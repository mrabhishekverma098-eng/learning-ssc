# SSC JE Civil portal: research & content plan

This document covers the research deliverables: exam research, syllabus breakdown, topic hierarchy, course map, resource and video mapping, the mock test plan, the content publishing workflow, the MVP feature list and the phase-wise roadmap.

The full topic-by-topic hierarchy (21 subjects, 116 topics, 635 subtopics), plus the per-topic content status and the video and resource tables, is in **[syllabus-breakdown.md](./syllabus-breakdown.md)**. That file is generated from the seed data with `npm run docs:syllabus`, so it always matches the app.

---

## 1. Exam research (as of Nov 2026)

> Verify every figure against the current notice on **ssc.gov.in** before relying on it. Third-party summaries (coaching sites) agree on the structure below, but they are not the official source.

| Paper | Part | Questions | Marks | Time | Negative marking |
|---|---|---|---|---|---|
| **Paper I** (CBT) | A: General Intelligence & Reasoning | 50 | 50 | 2 h (whole paper) | −0.25 per wrong |
| | B: General Awareness | 50 | 50 | | |
| | C: General Engineering (Civil & Structural) | 100 | 100 | | |
| **Paper II** (CBT) | General Engineering (Civil & Structural) | 100 | 300 | 2 h | −1 per wrong |

**What this means for the portal design**

1. **The brief needed one correction.** It listed Paper I as only Reasoning and GA. Paper I also contains **100 Civil questions (Part C)**, which is half the paper. So the Civil modules serve both papers, and the portal labels every Civil subject "Paper I (Part C) + Paper II".
2. **Paper I is the shortlisting filter**, based on normalised marks. Paper II is Civil-only at diploma level and decides merit. How Paper I and II combine in the final merit list varies by notice, so the portal tells students to check it rather than hard-coding a rule.
3. **The two papers use different negative marking.** +1/−0.25 and +3/−1 lead to different guessing strategies. The test engine stores marking per test, and the exam page explains the expected-value logic.
4. **Previous-year papers are not officially archived.** SSC publishes answer keys and response sheets for a limited window. The portal therefore (a) links to the official site, (b) labels original pattern-based questions "PYQ-style", never "PYQ", and (c) lets admins add legally obtained papers as resources.

## 2. Topic hierarchy

```
Exam
├── Paper I
│   ├── Part A: General Intelligence & Reasoning (8 topics)
│   ├── Part B: General Awareness (6 topics)
│   └── Part C: Civil Engineering ─┐
└── Paper II: Civil Engineering ───┴── 19 Civil subjects (102 topics)
        Subject → Topic (chapter) → Subtopics → Lessons → {short notes, detailed notes,
        formulas, solved examples, common mistakes, checklist} + questions + videos + resources
```

The data model mirrors this: `subjects → topics (with subtopics[]) → lessons`, and formulas, questions, videos and resources are tagged to a topic (and optionally a subject or lesson).

## 3. Course map & study priority

There is one course per subject. "Priority" is our indicative study priority from recent paper trends, **not** official weightage. The Paper II mock blueprint (100 questions) uses these per-subject draws:

| Block | Subjects | Paper II draws |
|---|---|---|
| Structures | Engineering Mechanics 4 · Solid Mechanics 9 · Structural Analysis 5 · RCC 9 · Steel 5 | 32 |
| Materials & management | Construction Materials & Mgmt 9 · Estimating & Valuation 6 | 15 |
| Geotech & surveying | Soil Mechanics 9 · Surveying 8 | 17 |
| Water resources | Fluid Mechanics 7 · Hydraulics 4 · Hydrology 3 · Irrigation 4 | 18 |
| Environmental | Water & Wastewater 7 · Air 2 · MSW 2 | 11 |
| Transportation | Transportation Infra 3 · Pavements 2 · Traffic 2 | 7 |

Admins can change these blueprints in **Admin → Mock tests** without code changes.

## 4. Content inventory & sourcing rules

| Content | Source | Licence handling | MVP volume |
|---|---|---|---|
| Lessons (short notes, detailed notes, solved examples, mistakes, checklist) | **Original**, written for this portal | Own content: host in full | 23 lessons, at least one per subject |
| Formula sheets | Original compilation of standard textbook results | Facts and formulas aren't copyrightable: host in full | 139 formulas across 60+ topics |
| Questions | **Original** MCQs with explanations; "PYQ-style" = modelled on recurring concepts | Own content | 163 |
| Videos | YouTube **embeds** of NPTEL lectures | NPTEL is Creative Commons; we embed rather than re-host, with the licence shown on each card | 11 real lectures (IDs verified via search) |
| External resources | Official sites, Indian Standards made public by Public.Resource.Org, free MOOCs, coaching sites | **Title, source, summary and link only**; paid items flagged "Paid" | 19 |
| Previous-year papers | ssc.gov.in answer-key windows | Link only, unless official or user-provided | Linked |

**Rules enforced in the product:** no copied coaching notes or PDFs; every external item shows source, type, free/paid, difficulty and licence; YouTube only through the official embed (`youtube-nocookie.com`), and a click-to-load player so nothing downloads until the student presses play.

## 5. Video mapping strategy

- **Attach levels:** subject, topic or lesson (a video can carry all three).
- **Resolution order on a lesson page:** lesson-tagged videos, then topic-tagged, then **recommended related videos** from the same subject (clearly labelled), plus a YouTube search link for the topic.
- **Stored fields:** title, YouTube ID, kind (video/playlist), with the embed URL, watch URL and thumbnail derived. Also channel, duration, description, difficulty, licence, subject/topic/lesson tags, sort order and status.
- **Library:** grouped by subject, filterable by subject, difficulty and type, with a text search.
- **Growth plan:** start each subject with one full NPTEL playlist, then attach 1–3 short videos per high-priority topic. Prefer CC-licensed channels; record the licence in the `license` field.

## 6. Mock test plan

| Type | How it's built | Marking | Count today |
|---|---|---|---|
| Topic quiz | All published questions of a topic | +1 / −0.25 | Auto: one per topic that has questions |
| Subject test | Up to 20 random questions from the subject | +1 / −0.25 | Auto: one per subject |
| Mixed revision | Blueprint across 3–6 subjects (structures; geotech & water; environment & transport) | +3 / −1 | 3 |
| Mini mocks | Paper I (50 Q / 30 min) and Paper II (40 Q / 48 min) blueprints | per paper | 2 |
| Full-length | Exact Paper I (200) and Paper II (100) blueprints | per paper | 2: fill from the bank as it grows; the timer scales while the bank is partial |

**Engine features:** timed or untimed mode, auto-submit, question palette (answered / not answered / marked / not visited), mark for review, clear response, keyboard shortcuts, a reshuffle on every retake, negative marking, a score/accuracy/time summary, subject-wise breakdown, a topics-to-revisit list, answer review filtered by wrong/skipped/marked/correct, attempt history, retake, and **weak-topic detection** (a topic is weak below 60% accuracy over 3 or more attempted questions, or when most of its questions are skipped).

**Bank growth target:** about 3× the Paper II draw per subject so repeats are rare. That's roughly 300 Civil questions, then 1000+ for several distinct full mocks. The admin dashboard tracks this as "Bank vs Paper II".

## 7. Content publishing workflow

```
Draft (editor) ──► Self-check ──► Review (SME) ──► Publish ──► Monitor ──► Revise
     │                │               │              │            │
 admin form       preview tab     fact/answer    status=      student
 status=draft     + checklist     verification   published    feedback,
                                                  (live in     accuracy
                                                  seconds)     outliers
```

1. **Draft:** the editor creates a lesson, question, video or resource with `status = draft`. Lessons support Markdown and KaTeX, with a live **Preview** tab.
2. **Self-check:** for every lesson, check that a summary, short notes, at least one solved example, common mistakes and a checklist exist; that every formula renders; and that numbers have been re-derived by hand.
3. **Review:** a second person verifies facts against the source (IS code, textbook, official notice) and re-solves every numerical question. In the MVP this happens outside the tool; Phase 2 adds a `review` status and reviewer assignment.
4. **Publish:** flip the status. `updateTag("content")` refreshes all public pages immediately.
5. **Monitor:** Phase 2 analytics flag questions with abnormal wrong-answer rates (likely wrong keys) and lessons with low completion.
6. **Licensing gate:** a video or resource can't be saved without a source; editors record the licence. Never upload copyrighted PDFs.

## 8. MVP feature list (built)

- ✅ Home: exam overview, updates, featured courses, featured videos, mock highlights, continue learning, quick access
- ✅ Exam overview: pattern, Paper I/II explained, marking, syllabus summary, 12-week roadmap, strategy, previous-paper guidance, FAQs
- ✅ Syllabus page (printable) and course listing with per-subject progress
- ✅ Subject pages: topics, lessons, formula sheet, videos, resources, practice
- ✅ Topic pages: overview, subtopics, lessons, short notes, formulas, common mistakes, important and PYQ-style questions with answer reveal, checklist, videos (with related-video fallback), external references
- ✅ Lesson pages: short notes, detailed notes, formulas, solved examples, mistakes, videos, practice, checklist, private notes, bookmark, mark complete, print/PDF, related lessons, prev/next
- ✅ Video library, notes library, resource directory, each with search and filters
- ✅ Test engine and results analytics (section 6), attempt history, progress dashboard, bookmarks and notes page
- ✅ Global search across subjects, topics, lessons, formulas, videos, resources and tests
- ✅ Admin and content editor: CRUD for lessons, questions, videos (with reorder), resources/PDF links, formulas, mock tests, announcements, topics and subjects; publish/unpublish; content-coverage dashboard
- ✅ Mobile-first responsive UI, keyboard accessible, fast (static prerendering with click-to-load video)

**Deliberately deferred:** student accounts and server-side progress, admin views of student analytics, uploading PDF files, multi-role permissions, diagrams in lessons.

## 9. Phase-wise roadmap

| Phase | Goal | Scope |
|---|---|---|
| **0 (done)** | Research & MVP | Everything in section 8 |
| **1: Content depth** (weeks 1–6) | Make it a complete study source | One lesson per topic (116), 600+ questions, SVG diagrams for SFD/BMD, Mohr's circle, flow nets and pavement layers, 2 videos per high-priority topic, IS-code value tables |
| **2: Accounts & analytics** (weeks 6–10) | Multi-device learners, admin insight | Auth (email OTP), roles (admin/editor/reviewer/student), move progress/bookmarks/attempts into Postgres, sync localStorage on first login, student and cohort analytics, question health (discrimination, wrong-key detection), review workflow |
| **3: Exam realism** (weeks 10–14) | Closer to the real CBT | Section-wise timers, Hindi/English toggle, a calculator-free numerical drill mode, server-side scoring (no answers sent to the client), rank and percentile among users |
| **4: Engagement & scale** | Retention | Spaced-repetition flashcards from formulas, daily quiz, study planner from exam date, streaks, PWA offline mode, notifications for SSC notices, discussion per question |

## 10. Sources consulted

- SSC JE exam pattern summaries: [MADE EASY](https://www.madeeasy.in/exams/ssc-je), [PW](https://www.pw.live/ae-je/exams/ssc-je-exam-pattern), [Oliveboard](https://www.oliveboard.in/ssc-je-exam-pattern/), [Testbook](https://testbook.com/ssc-je/syllabus), [Engineers Academy](https://www.engineersacademy.org/blog/ssc-je-exam-pattern/). All are third-party; the official notice on [ssc.gov.in](https://ssc.gov.in) prevails.
- NPTEL lecture videos on YouTube (IDs listed in [syllabus-breakdown.md](./syllabus-breakdown.md#video-mapping)).
- Engineering facts in lessons are standard textbook and IS-code results (IS 456:2000, IS 800:2007, IRC practice, CPHEEO norms), restated in original wording.
