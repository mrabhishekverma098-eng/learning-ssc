import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "./db";
import {
  LESSON_LIST_FIELDS,
  LESSON_TEXT_FIELDS,
  type Announcement,
  type BlueprintRow,
  type Formula,
  type GlossaryTerm,
  type Lang,
  type LangStatus,
  type Lesson,
  type MockTest,
  type Question,
  type RawAnnouncement,
  type RawFormula,
  type RawLesson,
  type RawMockTest,
  type RawQuestion,
  type RawResource,
  type RawSubject,
  type RawTopic,
  type RawVideo,
  type Resource,
  type Subject,
  type SyllabusChange,
  type SyllabusVersion,
  type TestDefinition,
  type TestQuestion,
  type Topic,
  type Video,
} from "./types";

// The content set is small (hundreds of rows), so it's loaded as one cached raw snapshot and one
// cached localized view per language. Admin mutations call updateTag(CONTENT_TAG).
export const CONTENT_TAG = "content";

type Row = Record<string, unknown>;
const all = (sql: string) => getDb().prepare(sql).all() as Row[];
const json = <T>(v: unknown, fallback: T): T => {
  try {
    return JSON.parse(String(v)) as T;
  } catch {
    return fallback;
  }
};
const plain = <T>(r: Row) => ({ ...r }) as T;

export interface RawContent {
  subjects: RawSubject[];
  topics: RawTopic[];
  lessons: RawLesson[];
  formulas: RawFormula[];
  videos: RawVideo[];
  resources: RawResource[];
  questions: RawQuestion[];
  mockTests: RawMockTest[];
  announcements: RawAnnouncement[];
  glossary: GlossaryTerm[];
  syllabusVersions: SyllabusVersion[];
  syllabusChanges: SyllabusChange[];
}

export async function getRawContent(): Promise<RawContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");

  return {
    subjects: all("SELECT * FROM subjects ORDER BY sort, id").map((r) => plain<RawSubject>(r)),
    topics: all("SELECT * FROM topics ORDER BY sort, id").map((r) => ({
      ...plain<RawTopic>(r),
      subtopics: json<string[]>(r.subtopics, []),
      subtopics_hi: json<string[]>(r.subtopics_hi, []),
    })),
    lessons: all("SELECT * FROM lessons ORDER BY sort, id").map((r) => {
      const l = plain<RawLesson>(r);
      for (const f of LESSON_LIST_FIELDS) (l as unknown as Row)[f] = json<string[]>(r[f], []);
      const hi: RawLesson["hi"] = {};
      for (const f of LESSON_TEXT_FIELDS) hi[f] = String(r[`${f}_hi`] ?? "");
      for (const f of LESSON_LIST_FIELDS) hi[f] = json<string[]>(r[`${f}_hi`], []);
      l.hi = hi;
      return l;
    }),
    formulas: all("SELECT * FROM formulas ORDER BY sort, id").map((r) => plain<RawFormula>(r)),
    videos: all("SELECT * FROM videos ORDER BY sort, id").map((r) => plain<RawVideo>(r)),
    resources: all("SELECT * FROM resources ORDER BY sort, id").map((r) => plain<RawResource>(r)),
    questions: all("SELECT * FROM questions ORDER BY id").map((r) => ({
      ...plain<RawQuestion>(r),
      options: json<string[]>(r.options, []),
      options_hi: json<string[]>(r.options_hi, []),
    })),
    mockTests: all("SELECT * FROM mock_tests ORDER BY sort, id").map((r) => ({ ...plain<RawMockTest>(r), blueprint: json<BlueprintRow[]>(r.blueprint, []) })),
    announcements: all("SELECT * FROM announcements ORDER BY pinned DESC, created_at DESC, id DESC").map((r) => plain<RawAnnouncement>(r)),
    glossary: all("SELECT * FROM glossary ORDER BY term_en COLLATE NOCASE").map((r) => plain<GlossaryTerm>(r)),
    syllabusVersions: all("SELECT * FROM syllabus_versions ORDER BY notice_date DESC, id DESC").map((r) => plain<SyllabusVersion>(r)),
    syllabusChanges: all("SELECT * FROM syllabus_changes ORDER BY id").map((r) => plain<SyllabusChange>(r)),
  };
}

// ─────────────────────────── Localization ───────────────────────────

export interface ContentSnapshot {
  lang: Lang;
  subjects: Subject[];
  topics: Topic[];
  lessons: Lesson[];
  formulas: Formula[];
  videos: Video[];
  resources: Resource[];
  questions: Question[];
  mockTests: MockTest[];
  announcements: Announcement[];
  glossary: GlossaryTerm[];
  syllabusVersions: SyllabusVersion[];
  syllabusChanges: SyllabusChange[];
}

const pick = (lang: Lang, en: string, hi: string | undefined) => (lang === "hi" && hi && hi.trim() ? hi : en);
const pickList = (lang: Lang, en: string[], hi: string[] | undefined) => (lang === "hi" && hi && hi.length === en.length ? hi : en);

function lessonStatus(lang: Lang, l: RawLesson): LangStatus {
  if (lang === "en") return "native";
  if (l.hi_status === "missing" || !l.hi.body) return "fallback";
  return l.hi_status === "reviewed" ? "native" : "draft";
}

export function localize(raw: RawContent, lang: Lang): ContentSnapshot {
  return {
    lang,
    subjects: raw.subjects.map((s) => ({
      id: s.id,
      slug: s.slug,
      name: pick(lang, s.name, s.name_hi),
      altName: lang === "hi" ? s.name : s.name_hi,
      paper: s.paper,
      section: s.section,
      priority: s.priority,
      description: pick(lang, s.description, s.description_hi),
      sort: s.sort,
    })),
    topics: raw.topics.map((t) => ({
      id: t.id,
      subject_id: t.subject_id,
      slug: t.slug,
      name: pick(lang, t.name, t.name_hi),
      altName: lang === "hi" ? t.name : t.name_hi,
      overview: pick(lang, t.overview, t.overview_hi),
      subtopics: pickList(lang, t.subtopics, t.subtopics_hi),
      syllabus_status: t.syllabus_status,
      official_ref: t.official_ref,
      sort: t.sort,
    })),
    lessons: raw.lessons.map((l) => {
      const ls = lessonStatus(lang, l);
      const useHi = ls !== "fallback" && lang === "hi";
      const out = { id: l.id, topic_id: l.topic_id, slug: l.slug, difficulty: l.difficulty, minutes: l.minutes, status: l.status, sort: l.sort, updated_at: l.updated_at, ls } as Lesson;
      for (const f of LESSON_TEXT_FIELDS) out[f] = useHi ? pick(lang, l[f], l.hi[f]) : l[f];
      for (const f of LESSON_LIST_FIELDS) out[f] = useHi && l.hi[f]?.length ? l.hi[f]! : l[f];
      return out;
    }),
    formulas: raw.formulas.map((f) => ({ id: f.id, topic_id: f.topic_id, name: pick(lang, f.name, f.name_hi), latex: f.latex, note: pick(lang, f.note, f.note_hi), sort: f.sort })),
    videos: raw.videos.map((v) => {
      const { title_hi, description_hi, ...rest } = v;
      return { ...rest, title: pick(lang, v.title, title_hi), description: pick(lang, v.description, description_hi) };
    }),
    resources: raw.resources.map((r) => {
      const { title_hi, description_hi, ...rest } = r;
      return { ...rest, title: pick(lang, r.title, title_hi), description: pick(lang, r.description, description_hi) };
    }),
    questions: raw.questions.map((q) => {
      const hasHi = lang === "hi" && q.hi_status !== "missing" && q.stem_hi && q.options_hi.length === 4;
      return {
        id: q.id,
        topic_id: q.topic_id,
        stem: hasHi ? q.stem_hi : q.stem,
        options: hasHi ? q.options_hi : q.options,
        answer: q.answer,
        explanation: hasHi ? q.explanation_hi || q.explanation : q.explanation,
        difficulty: q.difficulty,
        kind: q.kind,
        source: q.source,
        exam_year: q.exam_year,
        status: q.status,
        ls: lang === "en" ? "native" : !hasHi ? "fallback" : q.hi_status === "reviewed" ? "native" : "draft",
      } satisfies Question;
    }),
    mockTests: raw.mockTests.map((m) => {
      const { title_hi, description_hi, ...rest } = m;
      return { ...rest, title: pick(lang, m.title, title_hi), description: pick(lang, m.description, description_hi) };
    }),
    announcements: raw.announcements.map((a) => ({ id: a.id, title: pick(lang, a.title, a.title_hi), body: pick(lang, a.body, a.body_hi), url: a.url, pinned: a.pinned, created_at: a.created_at })),
    glossary: raw.glossary,
    syllabusVersions: raw.syllabusVersions,
    syllabusChanges: raw.syllabusChanges,
  };
}

/** Localized, cached content for one language. This is what pages use. */
export async function getContent(lang: Lang): Promise<ContentSnapshot> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return localize(await getRawContent(), lang);
}

// ─────────────────────────── Derived helpers (pure) ───────────────────────────

export const published = <T extends { status: string }>(items: T[]) => items.filter((i) => i.status === "published");

export function subjectBySlug(c: ContentSnapshot, slug: string) {
  return c.subjects.find((s) => s.slug === slug);
}

export function topicsOf(c: ContentSnapshot, subjectId: number, opts: { includeSupplementary?: boolean } = { includeSupplementary: true }) {
  return c.topics.filter((t) => t.subject_id === subjectId && (opts.includeSupplementary || t.syllabus_status === "core"));
}

export function topicBySlug(c: ContentSnapshot, slug: string) {
  const topic = c.topics.find((t) => t.slug === slug);
  if (!topic) return undefined;
  const subject = c.subjects.find((s) => s.id === topic.subject_id)!;
  return { topic, subject };
}

export function lessonsOfTopic(c: ContentSnapshot, topicId: number) {
  return published(c.lessons).filter((l) => l.topic_id === topicId);
}

/** Published lessons in syllabus order (subject → topic → lesson). */
export function orderedLessons(c: ContentSnapshot) {
  const topicOrder = new Map<number, number>();
  let i = 0;
  for (const s of c.subjects) for (const t of topicsOf(c, s.id)) topicOrder.set(t.id, i++);
  return published(c.lessons).sort((a, b) => (topicOrder.get(a.topic_id) ?? 0) - (topicOrder.get(b.topic_id) ?? 0) || a.sort - b.sort);
}

export function lessonContext(c: ContentSnapshot, slug: string) {
  const lesson = published(c.lessons).find((l) => l.slug === slug);
  if (!lesson) return undefined;
  const topic = c.topics.find((t) => t.id === lesson.topic_id)!;
  const subject = c.subjects.find((s) => s.id === topic.subject_id)!;
  const ordered = orderedLessons(c);
  const idx = ordered.findIndex((l) => l.id === lesson.id);
  return { lesson, topic, subject, prev: idx > 0 ? ordered[idx - 1] : undefined, next: idx < ordered.length - 1 ? ordered[idx + 1] : undefined };
}

export function lessonsOfSubject(c: ContentSnapshot, subjectId: number) {
  const ids = new Set(topicsOf(c, subjectId).map((t) => t.id));
  return orderedLessons(c).filter((l) => ids.has(l.topic_id));
}

export function formulasOfTopic(c: ContentSnapshot, topicId: number) {
  return c.formulas.filter((f) => f.topic_id === topicId);
}

export function questionsOfTopic(c: ContentSnapshot, topicId: number) {
  return published(c.questions).filter((q) => q.topic_id === topicId);
}

export function questionsOfSubject(c: ContentSnapshot, subjectId: number) {
  const ids = new Set(topicsOf(c, subjectId).map((t) => t.id));
  return published(c.questions).filter((q) => ids.has(q.topic_id));
}

/** Videos for a topic or lesson; falls back to subject-level videos when the topic has none. */
export function videosFor(c: ContentSnapshot, opts: { subjectId: number; topicId?: number; lessonId?: number }) {
  const vids = published(c.videos);
  const exact = vids.filter((v) => (opts.lessonId && v.lesson_id === opts.lessonId) || (opts.topicId && v.topic_id === opts.topicId));
  // Prefer videos in the reader's language first.
  const order = (list: Video[]) => [...list].sort((a, b) => Number(b.language === c.lang) - Number(a.language === c.lang));
  if (exact.length) return { videos: order(exact), fallback: false };
  return { videos: order(vids.filter((v) => v.subject_id === opts.subjectId)), fallback: true };
}

export function resourcesFor(c: ContentSnapshot, subjectId: number) {
  return published(c.resources).filter((r) => r.subject_id === subjectId || r.subject_id === null);
}

export function subjectStats(c: ContentSnapshot, subjectId: number) {
  const topics = topicsOf(c, subjectId);
  const topicIds = new Set(topics.map((t) => t.id));
  return {
    topics: topics.length,
    coreTopics: topics.filter((t) => t.syllabus_status === "core").length,
    lessons: published(c.lessons).filter((l) => topicIds.has(l.topic_id)).length,
    questions: published(c.questions).filter((q) => topicIds.has(q.topic_id)).length,
    formulas: c.formulas.filter((f) => topicIds.has(f.topic_id)).length,
    videos: published(c.videos).filter((v) => v.subject_id === subjectId).length,
  };
}

// ─────────────────────────── Tests ───────────────────────────

/** Topic quizzes and subject tests use Paper I marking (+1 / −0.25). Mocks carry their own marking. */
const PRACTICE_MARKING = { marksCorrect: 1, marksWrong: 0.25 };

export interface TestSummary extends TestDefinition {
  subjectSlug?: string;
}

export function listTests(c: ContentSnapshot): { mocks: TestSummary[]; subjects: TestSummary[]; topics: TestSummary[] } {
  const hi = c.lang === "hi";
  const subjectBySlugMap = new Map(c.subjects.map((s) => [s.slug, s]));
  const mocks = published(c.mockTests).map((m) => {
    const available = m.blueprint.reduce((sum, b) => {
      const s = subjectBySlugMap.get(b.subject);
      return sum + (s ? Math.min(b.count, questionsOfSubject(c, s.id).length) : 0);
    }, 0);
    return {
      id: `mock-${m.slug}`,
      title: m.title,
      kind: m.kind,
      description: m.description,
      durationMin: m.duration_min,
      questionCount: available,
      plannedCount: m.blueprint.reduce((s, b) => s + b.count, 0),
      marksCorrect: m.marks_correct,
      marksWrong: m.marks_wrong,
    } satisfies TestSummary;
  });

  const subjects = c.subjects
    .map((s) => {
      const count = Math.min(questionsOfSubject(c, s.id).length, 25);
      return {
        id: `subject-${s.slug}`,
        title: hi ? `${s.name}: विषय टेस्ट` : `${s.name}: Subject Test`,
        kind: "subject" as const,
        description: hi ? `${s.name} से ${count} यादृच्छिक प्रश्न।` : `${count} random questions from across ${s.name}.`,
        durationMin: Math.max(5, Math.ceil(count * 0.9)),
        questionCount: count,
        plannedCount: count,
        ...PRACTICE_MARKING,
        subjectSlug: s.slug,
      };
    })
    .filter((t) => t.questionCount > 0);

  const topics = c.topics
    .map((t) => {
      const subject = c.subjects.find((s) => s.id === t.subject_id)!;
      const n = questionsOfTopic(c, t.id).length;
      return {
        id: `topic-${t.slug}`,
        title: hi ? `${t.name}: क्विज़` : `${t.name}: Quiz`,
        kind: "topic" as const,
        description: hi ? `${t.name} पर ${n} प्रश्न।` : `${n} question${n === 1 ? "" : "s"} on ${t.name}.`,
        durationMin: Math.max(3, n),
        questionCount: n,
        plannedCount: n,
        ...PRACTICE_MARKING,
        subjectSlug: subject.slug,
      };
    })
    .filter((t) => t.questionCount > 0);

  return { mocks, subjects, topics };
}

export function allTestIds(c: ContentSnapshot) {
  const { mocks, subjects, topics } = listTests(c);
  return [...mocks, ...subjects, ...topics].map((t) => t.id);
}

export function getTestDefinition(c: ContentSnapshot, id: string): TestSummary | undefined {
  const { mocks, subjects, topics } = listTests(c);
  return [...mocks, ...subjects, ...topics].find((t) => t.id === id);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Bilingual question as served to the engine. */
function toTestQuestion(raw: RawContent, q: RawQuestion): TestQuestion {
  const t = raw.topics.find((x) => x.id === q.topic_id)!;
  const s = raw.subjects.find((x) => x.id === t.subject_id)!;
  const hasHi = q.hi_status !== "missing" && q.stem_hi && q.options_hi.length === 4;
  return {
    id: q.id,
    answer: q.answer,
    difficulty: q.difficulty,
    kind: q.kind,
    topic_slug: t.slug,
    subject_slug: s.slug,
    en: { stem: q.stem, options: q.options, explanation: q.explanation, topic: t.name, subject: s.name },
    hi: hasHi ? { stem: q.stem_hi, options: q.options_hi, explanation: q.explanation_hi || q.explanation, topic: t.name_hi || t.name, subject: s.name_hi || s.name } : null,
  };
}

/** Samples a fresh question set for a test (server-side, per request). Blueprint tests keep section order. */
export function sampleTest(raw: RawContent, testId: string): TestQuestion[] | null {
  const pub = raw.questions.filter((q) => q.status === "published");
  const topicIdsOfSubject = (subjectId: number) => new Set(raw.topics.filter((t) => t.subject_id === subjectId).map((t) => t.id));
  const ofSubject = (slug: string) => {
    const s = raw.subjects.find((x) => x.slug === slug);
    if (!s) return [];
    const ids = topicIdsOfSubject(s.id);
    return pub.filter((q) => ids.has(q.topic_id));
  };

  if (testId.startsWith("mock-")) {
    const mock = raw.mockTests.find((m) => `mock-${m.slug}` === testId && m.status === "published");
    if (!mock) return null;
    return mock.blueprint.flatMap((b) => shuffle(ofSubject(b.subject)).slice(0, b.count)).map((q) => toTestQuestion(raw, q));
  }
  if (testId.startsWith("subject-")) {
    const qs = ofSubject(testId.slice("subject-".length));
    return qs.length ? shuffle(qs).slice(0, 25).map((q) => toTestQuestion(raw, q)) : null;
  }
  if (testId.startsWith("topic-")) {
    const t = raw.topics.find((x) => `topic-${x.slug}` === testId);
    if (!t) return null;
    return shuffle(pub.filter((q) => q.topic_id === t.id)).map((q) => toTestQuestion(raw, q));
  }
  return null;
}

// ─────────────────────────── Search index ───────────────────────────

export interface SearchItem {
  type: "subject" | "topic" | "lesson" | "formula" | "video" | "resource" | "test" | "glossary";
  title: string;
  text: string;
  /** path WITHOUT the language prefix; the client adds it (external links are absolute) */
  href: string;
  subject?: string;
  subjectName?: string;
  difficulty?: string;
  external?: boolean;
}

export function buildSearchIndex(c: ContentSnapshot, raw: RawContent): SearchItem[] {
  const subjectOfTopic = (topicId: number | null) => {
    const t = c.topics.find((x) => x.id === topicId);
    return t ? c.subjects.find((s) => s.id === t.subject_id) : undefined;
  };
  const items: SearchItem[] = [];
  for (const s of c.subjects) items.push({ type: "subject", title: s.name, text: `${s.description} ${s.altName}`, href: `/subjects/${s.slug}`, subject: s.slug, subjectName: s.name });
  for (const t of c.topics) {
    const s = c.subjects.find((x) => x.id === t.subject_id)!;
    items.push({ type: "topic", title: t.name, text: `${t.overview} ${t.subtopics.join(" ")} ${t.altName}`, href: `/subjects/${s.slug}/${t.slug}`, subject: s.slug, subjectName: s.name });
  }
  for (const l of published(c.lessons)) {
    const s = subjectOfTopic(l.topic_id)!;
    const rawL = raw.lessons.find((x) => x.id === l.id);
    items.push({ type: "lesson", title: l.title, text: `${l.summary} ${l.short_notes} ${rawL?.title ?? ""} ${rawL?.hi.title ?? ""}`, href: `/lessons/${l.slug}`, subject: s.slug, subjectName: s.name, difficulty: l.difficulty });
  }
  for (const f of c.formulas) {
    const s = subjectOfTopic(f.topic_id)!;
    const t = c.topics.find((x) => x.id === f.topic_id)!;
    items.push({ type: "formula", title: f.name, text: `${f.note} ${t.name}`, href: `/subjects/${s.slug}/${t.slug}#formulas`, subject: s.slug, subjectName: s.name });
  }
  for (const v of published(c.videos)) {
    const s = c.subjects.find((x) => x.id === v.subject_id);
    items.push({ type: "video", title: v.title, text: `${v.description} ${v.channel}`, href: `/videos#v-${v.id}`, subject: s?.slug, subjectName: s?.name, difficulty: v.difficulty });
  }
  for (const r of published(c.resources)) {
    const s = c.subjects.find((x) => x.id === r.subject_id);
    items.push({ type: "resource", title: r.title, text: `${r.description} ${r.source}`, href: r.url, subject: s?.slug, subjectName: s?.name, difficulty: r.difficulty, external: true });
  }
  for (const g of c.glossary) {
    items.push({ type: "glossary", title: c.lang === "hi" ? `${g.term_hi} (${g.term_en})` : `${g.term_en} (${g.term_hi})`, text: `${g.definition_en} ${g.definition_hi}`, href: `/glossary#g-${g.id}` });
  }
  const tests = listTests(c);
  for (const t of [...tests.mocks, ...tests.subjects]) items.push({ type: "test", title: t.title, text: t.description, href: `/test/${t.id}`, subject: t.subjectSlug });
  return items;
}
