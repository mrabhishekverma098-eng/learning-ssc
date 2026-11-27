import { createHash } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { parseYouTubeUrl } from "../youtube.ts";
import { announcements, mockTests, resources, videos } from "./catalog.ts";
import { formulas } from "./formulas.ts";
import { glossary } from "./glossary.ts";
import { allLessons } from "./lessons/index.ts";
import { MIGRATIONS } from "./migrations.ts";
import { allQuestions } from "./questions/index.ts";
import { SCHEMA_SQL } from "./schema.ts";
import { syllabus } from "./syllabus.ts";
import { syllabusVersions } from "./syllabus-versions.ts";

type Row = Record<string, unknown>;
type Cell = string | number | null;

/** Base schema + ordered migrations. Idempotent. */
export function applySchema(db: DatabaseSync) {
  db.exec(SCHEMA_SQL);
  db.exec("CREATE TABLE IF NOT EXISTS schema_migrations (id INTEGER PRIMARY KEY, name TEXT NOT NULL, applied_at TEXT NOT NULL DEFAULT (datetime('now')))");
  const done = new Set((db.prepare("SELECT id FROM schema_migrations").all() as { id: number }[]).map((r) => r.id));
  for (const m of MIGRATIONS) {
    if (done.has(m.id)) continue;
    db.exec(m.sql);
    db.prepare("INSERT INTO schema_migrations (id, name) VALUES (?, ?)").run(m.id, m.name);
  }
}

/** Stable key for a question, independent of its database id (shared by both languages). */
export function questionKey(stem: string): string {
  return createHash("sha1").update(stem.trim().replace(/\s+/g, " ").toLowerCase()).digest("hex").slice(0, 16);
}

/** Hash of all seed content; sync runs only when this changes. */
export function seedFingerprint(): string {
  const data = JSON.stringify([syllabus, syllabusVersions, allLessons, formulas, allQuestions, videos, resources, mockTests, announcements, glossary]);
  return createHash("sha1").update(data).digest("hex");
}

const isEmpty = (v: unknown) => v === null || v === undefined || v === "" || v === "[]";

/**
 * Brings the database up to date with the seed files.
 * - Missing rows are inserted.
 * - Syllabus structure (subjects/topics: names, subtopics, status, official mapping) follows the seed: it is version-managed.
 * - Everything else only fills EMPTY fields, so admin edits and admin-added content are never overwritten.
 */
export function syncSeed(db: DatabaseSync): { inserted: Record<string, number> } {
  const inserted: Record<string, number> = {};
  const bump = (k: string) => (inserted[k] = (inserted[k] ?? 0) + 1);

  const fill = (table: string, id: number, current: Row, wanted: Record<string, Cell>) => {
    const cols = Object.keys(wanted).filter((c) => isEmpty(current[c]) && !isEmpty(wanted[c]));
    if (!cols.length) return;
    db.prepare(`UPDATE ${table} SET ${cols.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`).run(...cols.map((c) => wanted[c]), id);
  };
  const set = (table: string, id: number, values: Record<string, Cell>) => {
    const cols = Object.keys(values);
    db.prepare(`UPDATE ${table} SET ${cols.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`).run(...cols.map((c) => values[c]), id);
  };
  const insert = (table: string, values: Record<string, Cell>) => {
    const cols = Object.keys(values);
    return Number(db.prepare(`INSERT INTO ${table} (${cols.join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`).run(...cols.map((c) => values[c])).lastInsertRowid);
  };
  const one = (sql: string, ...args: Cell[]) => db.prepare(sql).get(...args) as Row | undefined;

  // ── Syllabus versions ──
  const versionId = new Map<string, number>();
  for (const v of syllabusVersions) {
    const existing = one("SELECT * FROM syllabus_versions WHERE code = ?", v.code);
    const values = { code: v.code, title: v.title, exam_year: v.examYear, notice_date: v.noticeDate, source_url: v.sourceUrl, notes: v.notes, is_current: v.isCurrent ? 1 : 0 };
    const id = existing ? Number(existing.id) : (bump("syllabus_versions"), insert("syllabus_versions", values));
    if (existing) set("syllabus_versions", id, values);
    versionId.set(v.code, id);
    for (const ch of v.changes) {
      db.prepare("INSERT OR IGNORE INTO syllabus_changes (version_id, change_type, topic_slug, detail) VALUES (?, ?, ?, ?)").run(id, ch.type, ch.topic, ch.detail);
    }
  }
  const currentVersion = syllabusVersions.find((v) => v.isCurrent);
  const currentVersionId = currentVersion ? versionId.get(currentVersion.code)! : null;

  // ── Subjects & topics (version-managed) ──
  const subjectId = new Map<string, number>();
  const topicId = new Map<string, number>();
  syllabus.forEach((s, i) => {
    const values = { slug: s.slug, name: s.name, paper: s.paper, section: s.section, name_hi: s.hi?.name ?? "", description_hi: s.hi?.description ?? "", sort: i };
    const existing = one("SELECT * FROM subjects WHERE slug = ?", s.slug);
    let id: number;
    if (existing) {
      id = Number(existing.id);
      set("subjects", id, values);
      fill("subjects", id, existing, { description: s.description, priority: s.priority });
    } else {
      id = insert("subjects", { ...values, priority: s.priority, description: s.description });
      bump("subjects");
    }
    subjectId.set(s.slug, id);
    s.topics.forEach((t, j) => {
      const tv = {
        subject_id: id,
        slug: t.slug,
        name: t.name,
        overview: t.overview,
        subtopics: JSON.stringify(t.subtopics),
        name_hi: t.hi?.name ?? "",
        overview_hi: t.hi?.overview ?? "",
        subtopics_hi: JSON.stringify(t.hi?.subtopics ?? []),
        syllabus_status: t.status ?? "core",
        official_ref: t.official ?? "",
        syllabus_version_id: currentVersionId,
        sort: j,
      };
      const ex = one("SELECT id FROM topics WHERE slug = ?", t.slug);
      if (ex) set("topics", Number(ex.id), tv);
      else bump("topics");
      topicId.set(t.slug, ex ? Number(ex.id) : insert("topics", tv));
    });
  });
  const need = (map: Map<string, number>, key: string, what: string) => {
    const v = map.get(key);
    if (v === undefined) throw new Error(`Seed error: unknown ${what} "${key}"`);
    return v;
  };

  // ── Lessons (fill-only) ──
  const firstLessonOfTopic = new Map<string, number>();
  allLessons.forEach((l, i) => {
    const en: Record<string, Cell> = {
      title: l.title,
      summary: l.summary,
      intro: l.intro ?? "",
      objectives: JSON.stringify(l.objectives ?? []),
      prerequisites: JSON.stringify(l.prerequisites ?? []),
      short_notes: l.shortNotes.trim(),
      body: l.body.trim(),
      examples: l.examples.trim(),
      applications: (l.applications ?? "").trim(),
      mistakes: l.mistakes.trim(),
      tips: (l.tips ?? "").trim(),
      recap: (l.recap ?? "").trim(),
      checklist: JSON.stringify(l.checklist),
    };
    const h = l.hi;
    const hi: Record<string, Cell> = h
      ? {
          title_hi: h.title,
          summary_hi: h.summary,
          intro_hi: h.intro ?? "",
          objectives_hi: JSON.stringify(h.objectives ?? []),
          prerequisites_hi: JSON.stringify(h.prerequisites ?? []),
          short_notes_hi: h.shortNotes.trim(),
          body_hi: h.body.trim(),
          examples_hi: h.examples.trim(),
          applications_hi: (h.applications ?? "").trim(),
          mistakes_hi: h.mistakes.trim(),
          tips_hi: (h.tips ?? "").trim(),
          recap_hi: (h.recap ?? "").trim(),
          checklist_hi: JSON.stringify(h.checklist),
        }
      : {};
    const tid = need(topicId, l.topic, "topic");
    const existing = one("SELECT * FROM lessons WHERE slug = ?", l.slug);
    let id: number;
    if (existing) {
      id = Number(existing.id);
      fill("lessons", id, existing, { ...en, ...hi });
      if (h && existing.hi_status === "missing") set("lessons", id, { hi_status: "draft" });
    } else {
      id = insert("lessons", { topic_id: tid, slug: l.slug, difficulty: l.difficulty, minutes: l.minutes, status: "published", sort: i, hi_status: h ? "draft" : "missing", ...en, ...hi });
      bump("lessons");
    }
    if (!firstLessonOfTopic.has(l.topic)) firstLessonOfTopic.set(l.topic, id);
  });

  // ── Formulas (key: name + latex) ──
  formulas.forEach((f, i) => {
    const tid = need(topicId, f.topic, "topic");
    const existing = one("SELECT * FROM formulas WHERE name = ? AND latex = ?", f.name, f.latex);
    const hi = { name_hi: f.hi?.name ?? "", note_hi: f.hi?.note ?? "" };
    if (existing) {
      set("formulas", Number(existing.id), { topic_id: tid });
      fill("formulas", Number(existing.id), existing, { note: f.note ?? "", ...hi });
    } else {
      insert("formulas", { topic_id: tid, name: f.name, latex: f.latex, note: f.note ?? "", sort: i, ...hi });
      bump("formulas");
    }
  });

  // ── Questions (key: qkey from the English stem) ──
  const seenKeys = new Set<string>();
  for (const q of allQuestions) {
    const qkey = questionKey(q.stem);
    if (seenKeys.has(qkey)) throw new Error(`Seed error: duplicate question "${q.stem.slice(0, 60)}"`);
    seenKeys.add(qkey);
    if (q.source === "pyq" && !q.examYear) throw new Error(`Seed error: PYQ without exam year "${q.stem.slice(0, 60)}"`);
    const tid = need(topicId, q.topic, "topic");
    const kind = q.kind === "pyq-style" ? "exam-pattern" : q.kind;
    const hi: Record<string, Cell> = q.hi ? { stem_hi: q.hi.stem, options_hi: JSON.stringify(q.hi.options), explanation_hi: q.hi.explanation } : {};
    let existing = one("SELECT * FROM questions WHERE qkey = ?", qkey);
    if (!existing) {
      // Rows seeded before qkeys existed: match by exact stem and adopt the key.
      existing = one("SELECT * FROM questions WHERE qkey IS NULL AND stem = ?", q.stem);
      if (existing) set("questions", Number(existing.id), { qkey });
    }
    if (existing) {
      const id = Number(existing.id);
      set("questions", id, { topic_id: tid });
      fill("questions", id, existing, hi);
      if (q.hi && existing.hi_status === "missing") set("questions", id, { hi_status: "draft" });
    } else {
      insert("questions", {
        qkey,
        topic_id: tid,
        stem: q.stem,
        options: JSON.stringify(q.options),
        answer: q.answer,
        explanation: q.explanation,
        difficulty: q.difficulty,
        kind,
        source: q.source ?? "original",
        exam_year: q.examYear ?? null,
        hi_status: q.hi ? "draft" : "missing",
        ...hi,
      });
      bump("questions");
    }
  }

  // ── Videos (key: youtube id) ──
  videos.forEach((v, i) => {
    const parsed = parseYouTubeUrl(v.url);
    if (!parsed) throw new Error(`Seed error: bad YouTube URL ${v.url}`);
    const tid = v.topic ? need(topicId, v.topic, "topic") : null;
    const existing = one("SELECT * FROM videos WHERE youtube_id = ?", parsed.id);
    const extra = { language: v.language ?? "en", last_verified: v.verified ?? "", title_hi: v.hi?.title ?? "", description_hi: v.hi?.description ?? "" };
    if (existing) {
      fill("videos", Number(existing.id), existing, { duration: v.duration ?? "", ...extra });
    } else {
      insert("videos", {
        subject_id: need(subjectId, v.subject, "subject"),
        topic_id: tid,
        lesson_id: v.topic ? firstLessonOfTopic.get(v.topic) ?? null : null,
        title: v.title,
        youtube_id: parsed.id,
        kind: parsed.kind,
        channel: v.channel,
        duration: v.duration ?? "",
        description: v.description,
        difficulty: v.difficulty,
        license: v.license,
        sort: i,
        ...extra,
      });
      bump("videos");
    }
  });

  // ── Resources (key: url) ──
  resources.forEach((r, i) => {
    const existing = one("SELECT * FROM resources WHERE url = ?", r.url);
    const extra = { language: r.language ?? "en", last_verified: r.lastVerified ?? "", title_hi: r.hi?.title ?? "", description_hi: r.hi?.description ?? "" };
    if (existing) {
      fill("resources", Number(existing.id), existing, extra);
    } else {
      insert("resources", {
        subject_id: r.subject ? need(subjectId, r.subject, "subject") : null,
        topic_id: r.topic ? need(topicId, r.topic, "topic") : null,
        title: r.title,
        source: r.source,
        type: r.type,
        description: r.description,
        url: r.url,
        difficulty: r.difficulty,
        access: r.access,
        license: r.license,
        sort: i,
        ...extra,
      });
      bump("resources");
    }
  });

  // ── Mock tests (key: slug) ──
  mockTests.forEach((m, i) => {
    m.blueprint.forEach((b) => need(subjectId, b.subject, "subject"));
    const existing = one("SELECT * FROM mock_tests WHERE slug = ?", m.slug);
    const hi = { title_hi: m.hi?.title ?? "", description_hi: m.hi?.description ?? "" };
    if (existing) fill("mock_tests", Number(existing.id), existing, hi);
    else {
      insert("mock_tests", { slug: m.slug, title: m.title, kind: m.kind, description: m.description, duration_min: m.durationMin, marks_correct: m.marksCorrect, marks_wrong: m.marksWrong, blueprint: JSON.stringify(m.blueprint), sort: i, ...hi });
      bump("mock_tests");
    }
  });

  // ── Announcements (key: title) ──
  for (const a of announcements) {
    const existing = one("SELECT * FROM announcements WHERE title = ?", a.title);
    const hi = { title_hi: a.hi?.title ?? "", body_hi: a.hi?.body ?? "" };
    if (existing) fill("announcements", Number(existing.id), existing, hi);
    else {
      insert("announcements", { title: a.title, body: a.body, url: a.url, pinned: a.pinned, ...hi });
      bump("announcements");
    }
  }

  // ── Glossary (key: English term) ──
  glossary.forEach((g, i) => {
    const existing = one("SELECT * FROM glossary WHERE term_en = ?", g.en);
    const values = { term_hi: g.hi, definition_en: g.defEn ?? "", definition_hi: g.defHi ?? "", subject_id: g.subject ? need(subjectId, g.subject, "subject") : null };
    if (existing) fill("glossary", Number(existing.id), existing, values);
    else {
      insert("glossary", { term_en: g.en, sort: i, ...values });
      bump("glossary");
    }
  });

  return { inserted };
}

/** Runs the sync only when the seed content changed since the last sync. */
export function syncIfChanged(db: DatabaseSync) {
  const fp = seedFingerprint();
  const row = db.prepare("SELECT value FROM meta WHERE key = 'seed_fingerprint'").get() as { value: string } | undefined;
  if (row?.value === fp) return null;
  const result = syncSeed(db);
  db.prepare("INSERT INTO meta (key, value) VALUES ('seed_fingerprint', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(fp);
  return result;
}
