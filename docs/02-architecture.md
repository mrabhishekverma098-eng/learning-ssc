# SSC JE Civil portal: architecture

## 1. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router, Cache Components, Partial Prerendering), React 19, TypeScript | Static-fast pages with server-side data, plus server actions for admin |
| Styling | Tailwind CSS v4 | Mobile-first utility styling, tiny CSS output |
| Content DB (MVP) | **SQLite via Node's built-in `node:sqlite`** | Zero native dependencies, a single file, easy to reset and seed |
| Content DB (production) | PostgreSQL (Neon, Supabase or RDS) | Concurrency, backups, multi-user data (schema in section 4) |
| Markdown & math | react-markdown, remark-gfm, remark-math, rehype-katex, KaTeX | Safe Markdown (no raw HTML) with LaTeX formulas |
| Learner state (MVP) | Browser localStorage, with export/import backup | No accounts needed to start |
| Video | YouTube embeds on `youtube-nocookie.com`, click-to-load | Privacy, and no player JavaScript until play |
| Hosting | Any Node 22.13+ host (Render, Railway, a VPS); Vercel once on Postgres | SQLite needs a persistent disk |

## 2. Architecture overview

```
                    ┌───────────────────────────── Browser ─────────────────────────────┐
                    │  Server-rendered pages (static shell + streamed content)          │
                    │  Client islands: test engine · progress · bookmarks · search ·    │
                    │  filters · video player · lesson actions                          │
                    │  localStorage: completed lessons, notes, bookmarks, attempts      │
                    └───────────────▲───────────────────────────────▲───────────────────┘
                                    │ HTML/RSC                       │ form posts (server actions)
┌───────────────────────────────────┴───────────── Next.js server ──┴───────────────────┐
│  app/ routes ── getContent() ['use cache', tag "content", cacheLife max] ── content.ts │
│                                          │                                             │
│  admin/actions.ts (auth check → validate → SQL → updateTag("content"))                 │
│                                          │                                             │
│  lib/db.ts ── node:sqlite ── data/portal.db (auto-created and seeded from src/lib/seed) │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

**Key decisions**

- **One cached content snapshot.** Content is small (hundreds of rows), so `getContent()` loads it all once, caches it with a tag, and pages derive what they need with pure helpers. Admin saves call `updateTag("content")`, and every public page refreshes on the next request.
- **Prerender everything public.** Subject, topic, lesson and test pages are generated at build from `generateStaticParams`. Params are awaited **inside `<Suspense>`**, so each route has a param-free App Shell. This lets Next re-prerender after content changes, and render slugs created after the build.
- **The admin is always dynamic.** `isAdmin()` reads cookies before anything else, so no admin page can be baked into the static build.
- **Test randomisation happens on the client.** The server ships the question pool for a test; the browser samples per blueprint, shuffles, times and scores. That is fine for practice; Phase 3 moves scoring server-side.

## 3. Folder structure

```
src/
  app/                       routes (see site map)
    admin/                   login, dashboard, [entity] CRUD, actions.ts (server actions)
  components/                UI: test-engine, result-view, library, progress-*, video-card, markdown, ui …
    admin/                   entity-form (generic form + Markdown preview), admin-shell
  lib/
    content.ts               cached snapshot + derived helpers + test builder + search index
    db.ts                    SQLite connection, schema apply + one-time seed
    store.ts                 client learner store (localStorage) + scoring + weak-topic analytics
    youtube.ts               URL parsing → id/kind/embed/thumbnail
    admin/auth.ts            password → HMAC session cookie
    admin/entities.ts        declarative CRUD config for 9 content types
    seed/                    syllabus, lessons, formulas, questions, videos, resources, mocks, schema
scripts/
  db-reset.ts                rebuild data/portal.db from seed
  export-syllabus.ts         regenerate docs/syllabus-breakdown.md
```

## 4. Database schema

### 4.1 MVP (SQLite, implemented): `src/lib/seed/schema.ts`

`subjects`, `topics` (subtopics as JSON), `lessons` (short_notes, body, examples, mistakes, checklist JSON, status), `formulas`, `videos`, `resources`, `questions` (options JSON, answer index), `mock_tests` (blueprint JSON, marking), `announcements`.

### 4.2 Target (PostgreSQL, Phase 2)

```sql
-- Identity
create table roles        (id smallint primary key, name text unique not null);   -- admin, editor, reviewer, student
create table users        (id uuid primary key default gen_random_uuid(), email citext unique not null,
                           name text, role_id smallint not null references roles(id) default 4,
                           exam_date date, created_at timestamptz default now());

-- Catalogue
create table courses      (id serial primary key, slug text unique, title text, description text);  -- e.g. "SSC JE Civil 2027"
create table subjects     (id serial primary key, course_id int references courses(id), slug text unique not null,
                           name text not null, paper text not null, section text not null, priority text,
                           description text, sort int default 0);
create table topics       (id serial primary key, subject_id int not null references subjects(id) on delete cascade,
                           slug text unique not null, name text not null, overview text, sort int default 0);
create table subtopics    (id serial primary key, topic_id int not null references topics(id) on delete cascade,
                           name text not null, sort int default 0);
create table lessons      (id serial primary key, topic_id int not null references topics(id) on delete cascade,
                           slug text unique not null, title text not null, summary text, difficulty text,
                           minutes int, status text not null default 'draft',      -- draft|review|published
                           author_id uuid references users(id), reviewer_id uuid references users(id),
                           sort int default 0, published_at timestamptz, updated_at timestamptz default now());
create table notes        (id serial primary key, lesson_id int not null references lessons(id) on delete cascade,
                           kind text not null,        -- short|detailed|mistakes|checklist
                           body_md text not null, sort int default 0);
create table formulas     (id serial primary key, topic_id int references topics(id) on delete cascade,
                           name text not null, latex text not null, note text, sort int default 0);
create table examples     (id serial primary key, lesson_id int references lessons(id) on delete cascade,
                           problem_md text not null, solution_md text not null, sort int default 0);
create table tags         (id serial primary key, name text unique not null);
create table content_tags (tag_id int references tags(id) on delete cascade, entity text, entity_id int,
                           primary key (tag_id, entity, entity_id));

-- Media & links
create table videos       (id serial primary key, subject_id int references subjects(id), topic_id int references topics(id),
                           lesson_id int references lessons(id), title text not null, youtube_id text not null,
                           kind text not null default 'video', channel text, duration_sec int, description text,
                           difficulty text, license text, sort int default 0, status text default 'published');
create table resources    (id serial primary key, subject_id int references subjects(id), topic_id int references topics(id),
                           title text not null, source text, type text, description text, url text not null,
                           file_key text,             -- object storage key for official/user-provided PDFs
                           difficulty text, access text check (access in ('free','paid')), license text,
                           sort int default 0, status text default 'published');

-- Assessment
create table questions    (id serial primary key, topic_id int not null references topics(id), stem_md text not null,
                           explanation_md text, difficulty text, kind text, source text, year int,
                           status text default 'draft', created_by uuid references users(id));
create table answers      (id serial primary key, question_id int not null references questions(id) on delete cascade,
                           body_md text not null, is_correct boolean not null default false, sort int);
create table quizzes      (id serial primary key, topic_id int references topics(id), title text, question_ids int[]);
create table mock_tests   (id serial primary key, slug text unique, title text, kind text, duration_min int,
                           marks_correct numeric, marks_wrong numeric, blueprint jsonb, status text, sort int);
create table test_attempts(id uuid primary key, user_id uuid references users(id), test_ref text not null,
                           started_at timestamptz, submitted_at timestamptz, duration_sec int,
                           question_ids int[] not null, marking jsonb not null);
create table results      (attempt_id uuid references test_attempts(id) on delete cascade, question_id int,
                           chosen_answer_id int, is_correct boolean, marked boolean, time_spent_sec int,
                           primary key (attempt_id, question_id));

-- Learner state
create table progress     (user_id uuid references users(id) on delete cascade, lesson_id int references lessons(id) on delete cascade,
                           completed_at timestamptz, last_visited_at timestamptz, primary key (user_id, lesson_id));
create table bookmarks    (user_id uuid references users(id) on delete cascade, entity text, entity_id int,
                           created_at timestamptz default now(), primary key (user_id, entity, entity_id));
create table user_notes   (user_id uuid references users(id) on delete cascade, lesson_id int references lessons(id) on delete cascade,
                           body text, updated_at timestamptz, primary key (user_id, lesson_id));
create table announcements(id serial primary key, title text, body text, url text, pinned boolean, created_at timestamptz default now());

create index on results (question_id);                      -- question health analytics
create index on test_attempts (user_id, submitted_at desc);
```

**Analytics queries this enables:** per-user topic accuracy (`results ⨝ questions` grouped by topic), cohort weak topics, question difficulty and discrimination (flagging wrong answer keys), and lesson completion funnels.

## 5. Mock test architecture

```
TestDefinition  { id, title, kind, durationMin, marksCorrect, marksWrong, blueprint|null, questionCount, pool[] }
   ▲  built server-side by getTestDefinition(id)   ids: topic-<slug> | subject-<slug> | mock-<slug>
   │
TestEngine (client)
   start → pickQuestions (per-subject quota from the blueprint, in section order, else random sample)
         → state: answers[], marked[], visited[], current, startedAt
         → timer (1 s tick; auto-submit at 0; time scaled if the bank can't fill the blueprint)
   submit → Attempt { items[] with stem/options/answer/chosen/explanation/topic/subject } → localStorage
         → /results?attempt=<id>
ResultView
   scoreAttempt  → correct, wrong, skipped, score (= c·+m − w·m′), accuracy, percent
   topicPerformance / weakTopics → "Topics to revisit" + Progress dashboard
```

Attempts store a snapshot of each question, so the review stays correct even if an admin later edits it.

## 6. Admin & editor workflow

- **Auth (MVP):** one `ADMIN_PASSWORD`. Login sets an httpOnly cookie holding an HMAC of the password. Every server action re-checks it. In production, login is disabled if the variable is unset. In development the password defaults to `admin`, with a visible warning.
- **Generic CRUD:** `lib/admin/entities.ts` declares the fields, list columns, validation (`toRow`) and decoding (`fromRow`) for lessons, questions, videos, resources, formulas, mock tests, announcements, topics and subjects. Only whitelisted column names reach SQL; all values are parameterised.
- **Editor features:** a Markdown and LaTeX live preview, a YouTube URL parser (watch, youtu.be, shorts, embed and playlist URLs), up/down reordering, publish/unpublish, search, delete with confirmation (cascade warning for subjects and topics), and a coverage dashboard (topics with lessons, bank vs Paper II draws, drafts).
- **Phase 2:** separate admin/editor/reviewer roles, a `review` status, an audit log, PDF upload to object storage (official or user-provided files only), and student/cohort analytics screens.

## 7. Page-by-page site map

| Route | Page | Data / interactivity |
|---|---|---|
| `/` | Home | Hero, continue learning (client), exam at a glance, quick access, updates, featured subjects, videos, mocks |
| `/exam` | Exam overview | Pattern table, Paper I/II, marking, syllabus summary, roadmap, strategy, PYQ guidance, FAQ |
| `/syllabus` | Syllabus | Collapsible tree of all subjects → topics → subtopics; printable |
| `/courses` | Course listing | Paper I and Civil course cards with stats and progress bar |
| `/subjects/[subject]` | Subject detail | Topics + lessons, formula sheet, videos, resources, practice links |
| `/subjects/[subject]/[topic]` | Topic detail | Overview, subtopics, lessons, short notes, formulas, mistakes, questions (reveal), checklist, videos (+ fallback), references |
| `/lessons/[lesson]` | Lesson | Notes, formulas, examples, mistakes, videos, practice, checklist, private notes, bookmark, complete, print, prev/next |
| `/videos` | Video library | Grouped by subject; filters for subject, difficulty and type; search |
| `/notes` | Notes library | Lessons + formula sheets; filters; completion ticks |
| `/resources` | Resource directory | Source, type, free/paid, difficulty, subject tag, licence, link; filters |
| `/practice` | Quiz & mock hub | Mini mocks, full mocks, subject tests, topic quizzes |
| `/test/[testId]` | Test | Test engine |
| `/results` | Results | `?attempt=` detail with analytics, or attempt history |
| `/progress` | Progress dashboard | Overall %, per subject, weak topics, recent scores, backup/restore |
| `/bookmarks` | Bookmarks | Bookmarks + private lesson notes |
| `/search` | Search | Ranked results across all content types with filters |
| `/admin`, `/admin/login`, `/admin/[entity]` | Admin | Dashboard, login, CRUD for 9 content types |

## 8. Performance, accessibility & security

- Static prerendering for all public pages, click-to-load video, lazy thumbnails, and no client JavaScript for Markdown/KaTeX on most pages (rendered on the server).
- Skip link, visible focus rings, `aria-current` navigation, labelled form controls, live timer region, accessible dialog for submit, and colour plus text labels in the question palette.
- Markdown has raw HTML disabled; KaTeX runs with `trust: false`; external links use `rel="noreferrer"`; admin cookie is httpOnly + SameSite=Lax (+ Secure in production); server actions get Next's built-in origin checks.

## 9. Future expansion ideas

- Other SSC JE branches (Electrical, Mechanical) and state AE/JE exams: just new `courses`, plus shared Paper I modules.
- An AI tutor grounded on the portal's own notes ("explain this step", "make 5 more like this"), with every generated question reviewed before publishing.
- Formula flashcards with spaced repetition; a daily 10-question challenge.
- A personalised study planner from the exam date, available hours and weak topics.
- Hindi medium content, PWA offline packs for low-connectivity users, Telegram/WhatsApp daily quiz bots.
- Live leaderboards for scheduled all-India mocks with percentile prediction.
