# Content workflow: adding, translating, verifying and publishing

This is the working guide for anyone adding content to the portal, whether through the seed files (bulk, version-controlled) or through `/admin` (one item at a time, live immediately).

## 1. Where content lives

| Content | Seed files (`src/lib/seed/`) | Admin |
|---|---|---|
| Subjects, topics, syllabus status | `syllabus.ts` | Topics, Subjects |
| Syllabus versions and change log | `syllabus-versions.ts` | Syllabus versions |
| Lessons | `lessons/*.ts`, registered in `lessons/index.ts` | Lessons |
| Questions | `questions/*.ts`, registered in `questions/index.ts` | Question bank |
| Formulas | `formulas.ts` | Formulas |
| Glossary | `glossary.ts` | Glossary |
| Videos, resources, mock blueprints, announcements | `catalog.ts` | Matching admin pages |

- `npm run db:sync` applies migrations and adds **new** seed content **without overwriting admin edits** (it is fill-only for content). Syllabus-managed fields such as topic status and official reference are the exception: they always follow `syllabus.ts`.
- `npm run db:reset` deletes the local database and rebuilds it from the seed. Use it only for development databases.
- The app re-syncs automatically when the seed fingerprint changes, so a deploy with new seed content updates the database on first start.

## 2. Lessons

Every lesson has the same sections, in both languages:

`title, summary, intro, objectives, prerequisites, shortNotes, body, examples, applications, mistakes, tips, recap, checklist`

Plus metadata: `topic`, `slug`, `difficulty`, `minutes`. Sections left empty are hidden on the page.

**Writing rules**
- Notes must be original. Explain in your own words and work examples yourself; never paste from books, coaching notes or paid courses.
- Quote code values (IS 456, IS 800, IRC…) as facts with the code name, not reproduced clauses.
- Maths uses KaTeX: `$…$` inline, `$$…$$` display.
- Diagrams are bilingual SVG components in `src/components/diagrams.tsx`, embedded with a fenced block:

  ```
  ~~~diagram
  sfd-bmd-ss-udl
  ~~~
  ```

  Inside `String.raw` template literals use the `~~~` fence, because backticks would end the string.
- Inside `String.raw`, avoid backticks and the `${` sequence.

## 3. Hindi translations

Each translatable item has a `hi_status`:

| Status | Meaning | What learners see |
|---|---|---|
| `missing` | No Hindi text | English, with a note that Hindi is not yet available |
| `draft` | Hindi written but not checked by a subject expert | Hindi, with an "under review" notice |
| `reviewed` | Checked by a subject expert | Hindi, no notice |

Rules:
- **Never mark a machine translation `reviewed`.** Machine or AI drafts stay `draft` until a person who knows the subject checks the technical terms, numbers and answer explanations.
- Use the bilingual glossary (`/glossary`, admin → Glossary) for standard technical terms; keep the English term in brackets where Hindi usage varies, e.g. "अपरूपण बल (Shear force)".
- Numbers, formulas, units and IS code numbers stay identical in both languages.
- A question has **one ID and one answer key**; only the stem, options and explanation are translated. Options must stay in the same order.
- The admin form shows English and Hindi side by side; each can be edited independently. Adding Hindi text to an item marked `missing` moves it to `draft` automatically.
- **Admin → Translations** lists lessons awaiting Hindi, Hindi drafts awaiting review, and questions and short texts still missing Hindi.

In seed files, the Phase 1 questions take their Hindi from `questions/base-hi.ts`, matched by position and checked against a prefix of the English stem. A mismatch stops the seed run.

## 4. Questions

- `source: "original"` for everything written for the portal. The `bq()` helper in `questions/helpers.ts` sets this and takes both languages.
- `source: "pyq"` **only** for a genuine previous-year question with a verified `examYear` (and the paper/shift in the explanation). The seed refuses a PYQ without a year. Never label an invented question as a PYQ; "exam-pattern" is the honest label for questions modelled on recurring concepts.
- Duplicates are rejected: the key is a hash of the normalised English stem. Also avoid near-duplicates that test the same fact with different wording; search the bank first.
- Every question needs a worked explanation, a difficulty and a kind (`concept`, `formula`, `numerical`, `theory`, `application`, `advanced`, `exam-pattern`).
- Check the answer key by working the problem independently before publishing.

## 5. Syllabus updates (when SSC publishes a new notice)

1. Read the new notice's scheme of examination and syllabus sections (and any corrigenda/addenda).
2. Add a version to `syllabus-versions.ts` with the notice title, date, source URL and a change list (`added`, `renamed`, `merged`, `expanded`, `supplementary`, `removed`).
3. Update `syllabus.ts`: topic names, subtopics, `official` reference lines, and `syllabus_status` (`core` or `supplementary`). Never delete a topic that still has lessons or questions; mark it supplementary instead.
4. Run `npm run db:sync`, then `npm run docs:syllabus` to regenerate `docs/syllabus-breakdown.md`.
5. Check `/en/syllabus`: the verification banner, change log and supplementary groups should reflect the new version.

## 6. Videos

- Only embed videos the owner allows to be embedded, from channels whose licence or terms permit it (NPTEL lectures are CC BY-SA). Prefer one or two strong videos per high-priority topic over many weak ones.
- Set `language` (`en`, `hi`, `mixed`) so the library's language filter works.
- Run `npm run videos:verify` before each release. It checks every video through YouTube's oEmbed endpoint and stamps `last_verified`; `-- --unpublish` moves failing videos to draft. Playlists can't be confirmed by oEmbed, so they are reported as `WARN` when the playlist exists; check those in the admin preview.

## 7. Resources

- Link and summarise; **never re-host** copyrighted PDFs, books or coaching material. Host only official, public-domain, openly licensed or user-provided files.
- Record type, language, free/paid, and `last_verified`. Recheck links periodically and mark dead ones as draft.

## 8. Before publishing a release

```bash
npm run typecheck && npm run lint
npm run db:reset          # seed validates: duplicates, PYQ years, Hindi alignment
npm run videos:verify
npm run docs:syllabus
npm run build             # prerenders /en and /hi
```

Then smoke-test in both languages: a lesson, a topic quiz (switch language mid-test), results, progress, glossary and the syllabus page.
