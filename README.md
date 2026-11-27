# SSC JE Civil: learning portal

A bilingual (English / हिन्दी) study portal for the SSC Junior Engineer (Civil) exam. Students can study topic-wise, watch lectures, read notes and formula sheets, take quizzes and full-pattern mock tests with SSC negative marking, review answers, track progress and revisit weak topics.

## Quick start

Requires **Node.js 22.13+** (uses the built-in `node:sqlite`; no native dependencies).

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /en or /hi
```

The SQLite database (`data/portal.db`) is created and seeded automatically on first run.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build && npm start` | Production build and server |
| `npm run db:reset` | Delete and re-seed the database from `src/lib/seed/` |
| `npm run db:sync` | Apply migrations and add new seed content, keeping admin edits |
| `npm run videos:verify` | Check every YouTube video is public and embeddable; stamps `last_verified` |
| `npm run docs:syllabus` | Regenerate `docs/syllabus-breakdown.md` from the seed |
| `npm run typecheck` / `npm run lint` | Checks |

## Admin / content editor

Open `/admin`. In development the password is `admin`. **For any deployment, set `ADMIN_PASSWORD`** (see `.env.example`); without it, admin login is disabled in production.

You can manage lessons, questions, YouTube videos (paste any YouTube URL), resources, formulas, glossary terms, mock-test blueprints, announcements, topics, subjects and syllabus versions. English and Hindi are edited side by side; **Admin → Translations** lists what still needs Hindi or expert review. Changes go live immediately.

## What’s inside

- **Syllabus verified against the SSC JE 2026 notice (02.09.2026)**: 21 subjects, 127 topics (114 core, 13 supplementary), with version history and a change log
- **English and Hindi throughout**: URL-based language (`/en`, `/hi`), remembered choice, progress shared across languages, and tests that keep the same attempt when you switch language mid-test
- **51 original lessons** (35 in Hindi), **310 original bilingual MCQs**, **139 formulas**, a **210-term bilingual glossary** and inline SVG diagrams
- **11 NPTEL lectures** (Creative Commons; checked with `npm run videos:verify`) and **19 curated external resources** (links and summaries only)
- A test engine with a timer, question palette, mark-for-review, SSC negative marking, the on-screen IS 456 table and calculator, results analytics and weak-topic detection
- Progress, bookmarks and notes saved in the browser, with export/import backup

## Docs

- [docs/01-research-and-plan.md](docs/01-research-and-plan.md): exam research, course map, content rules, video/resource mapping, mock plan, publishing workflow, MVP list, roadmap
- [docs/02-architecture.md](docs/02-architecture.md): stack, architecture, DB schema (MVP + target Postgres), test engine, admin, site map
- [docs/03-content-workflow.md](docs/03-content-workflow.md): writing, translating, verifying and publishing content; syllabus updates
- [docs/syllabus-breakdown.md](docs/syllabus-breakdown.md): full topic hierarchy with content status (generated)

## Content policy

Notes and questions are original. Questions are labelled "exam-pattern" when modelled on recurring concepts; they are **not** previous-year questions, and the seed refuses any question labelled PYQ without a verified year. Hindi drafts are shown with an "under review" notice until a subject expert checks them. External material is linked, never copied. Always confirm exam details on [ssc.gov.in](https://ssc.gov.in).
