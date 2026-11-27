// Shared domain types.
//
// Two layers:
//  - Raw* types mirror database rows (both languages side by side: `name` + `name_hi`).
//  - The un-prefixed types (Subject, Topic, Lesson…) are LOCALIZED views: text fields already hold the
//    chosen language, and `ls` says where the text came from. Pages only ever see localized views.

export type Lang = "en" | "hi";
export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Status = "published" | "draft";
export type Section = "reasoning" | "awareness" | "civil";
export type HiStatus = "missing" | "draft" | "reviewed";

/** Language status of a localized item: native (English, or reviewed Hindi), draft (Hindi under review), fallback (Hindi missing → English shown). */
export type LangStatus = "native" | "draft" | "fallback";

// ─────────────────────────── Raw rows ───────────────────────────

export interface RawSubject {
  id: number;
  slug: string;
  name: string;
  name_hi: string;
  paper: string;
  section: Section;
  priority: "High" | "Medium" | "Low";
  description: string;
  description_hi: string;
  sort: number;
}

export interface RawTopic {
  id: number;
  subject_id: number;
  slug: string;
  name: string;
  name_hi: string;
  overview: string;
  overview_hi: string;
  subtopics: string[];
  subtopics_hi: string[];
  syllabus_status: "core" | "supplementary";
  official_ref: string;
  sort: number;
}

export const LESSON_TEXT_FIELDS = ["title", "summary", "intro", "short_notes", "body", "examples", "applications", "mistakes", "tips", "recap"] as const;
export const LESSON_LIST_FIELDS = ["objectives", "prerequisites", "checklist"] as const;
type LessonText = Record<(typeof LESSON_TEXT_FIELDS)[number], string>;
type LessonLists = Record<(typeof LESSON_LIST_FIELDS)[number], string[]>;

export interface RawLesson extends LessonText, LessonLists {
  id: number;
  topic_id: number;
  slug: string;
  difficulty: Difficulty;
  minutes: number;
  status: Status;
  sort: number;
  updated_at: string;
  hi_status: HiStatus;
  hi: Partial<LessonText & LessonLists>;
}

export interface RawFormula {
  id: number;
  topic_id: number;
  name: string;
  name_hi: string;
  latex: string;
  note: string;
  note_hi: string;
  sort: number;
}

export interface RawQuestion {
  id: number;
  qkey: string | null;
  topic_id: number;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
  stem_hi: string;
  options_hi: string[];
  explanation_hi: string;
  hi_status: HiStatus;
  difficulty: Difficulty;
  kind: string;
  source: "original" | "pyq";
  exam_year: number | null;
  status: Status;
}

export interface RawVideo {
  id: number;
  subject_id: number | null;
  topic_id: number | null;
  lesson_id: number | null;
  title: string;
  title_hi: string;
  youtube_id: string;
  kind: "video" | "playlist";
  channel: string;
  duration: string;
  description: string;
  description_hi: string;
  difficulty: Difficulty;
  license: string;
  language: "en" | "hi" | "mixed";
  last_verified: string;
  sort: number;
  status: Status;
}

export interface RawResource {
  id: number;
  subject_id: number | null;
  topic_id: number | null;
  title: string;
  title_hi: string;
  source: string;
  type: string;
  description: string;
  description_hi: string;
  url: string;
  difficulty: Difficulty;
  access: "free" | "paid";
  license: string;
  language: "en" | "hi" | "both";
  last_verified: string;
  sort: number;
  status: Status;
}

export interface BlueprintRow {
  /** subject slug */
  subject: string;
  count: number;
}

export interface RawMockTest {
  id: number;
  slug: string;
  title: string;
  title_hi: string;
  kind: "full-paper-1" | "full-paper-2" | "subject" | "mixed";
  description: string;
  description_hi: string;
  duration_min: number;
  marks_correct: number;
  marks_wrong: number;
  blueprint: BlueprintRow[];
  status: Status;
  sort: number;
}

export interface RawAnnouncement {
  id: number;
  title: string;
  title_hi: string;
  body: string;
  body_hi: string;
  url: string;
  pinned: number;
  created_at: string;
}

export interface GlossaryTerm {
  id: number;
  term_en: string;
  term_hi: string;
  definition_en: string;
  definition_hi: string;
  subject_id: number | null;
}

export interface SyllabusVersion {
  id: number;
  code: string;
  title: string;
  exam_year: number;
  notice_date: string;
  source_url: string;
  notes: string;
  is_current: number;
}

export interface SyllabusChange {
  id: number;
  version_id: number;
  change_type: string;
  topic_slug: string;
  detail: string;
}

// ─────────────────────────── Localized views ───────────────────────────

export interface Subject {
  id: number;
  slug: string;
  name: string;
  /** the other language's name, handy for bilingual headings */
  altName: string;
  paper: string;
  section: Section;
  priority: "High" | "Medium" | "Low";
  description: string;
  sort: number;
}

export interface Topic {
  id: number;
  subject_id: number;
  slug: string;
  name: string;
  altName: string;
  overview: string;
  subtopics: string[];
  syllabus_status: "core" | "supplementary";
  official_ref: string;
  sort: number;
}

export interface Lesson extends LessonText, LessonLists {
  id: number;
  topic_id: number;
  slug: string;
  difficulty: Difficulty;
  minutes: number;
  status: Status;
  sort: number;
  updated_at: string;
  ls: LangStatus;
}

export interface Formula {
  id: number;
  topic_id: number;
  name: string;
  latex: string;
  note: string;
  sort: number;
}

export interface Question {
  id: number;
  topic_id: number;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: Difficulty;
  kind: string;
  source: "original" | "pyq";
  exam_year: number | null;
  status: Status;
  ls: LangStatus;
}

export interface Video {
  id: number;
  subject_id: number | null;
  topic_id: number | null;
  lesson_id: number | null;
  title: string;
  youtube_id: string;
  kind: "video" | "playlist";
  channel: string;
  duration: string;
  description: string;
  difficulty: Difficulty;
  license: string;
  language: "en" | "hi" | "mixed";
  last_verified: string;
  sort: number;
  status: Status;
}

export interface Resource {
  id: number;
  subject_id: number | null;
  topic_id: number | null;
  title: string;
  source: string;
  type: string;
  description: string;
  url: string;
  difficulty: Difficulty;
  access: "free" | "paid";
  license: string;
  language: "en" | "hi" | "both";
  last_verified: string;
  sort: number;
  status: Status;
}

export interface MockTest {
  id: number;
  slug: string;
  title: string;
  kind: RawMockTest["kind"];
  description: string;
  duration_min: number;
  marks_correct: number;
  marks_wrong: number;
  blueprint: BlueprintRow[];
  status: Status;
  sort: number;
}

export interface Announcement {
  id: number;
  title: string;
  body: string;
  url: string;
  pinned: number;
  created_at: string;
}

// ─────────────────────────── Tests ───────────────────────────

/** One question as delivered to the test engine: both languages, so a language switch mid-test keeps the attempt. */
export interface TestQuestion {
  id: number;
  answer: number;
  difficulty: Difficulty;
  kind: string;
  topic_slug: string;
  subject_slug: string;
  en: { stem: string; options: string[]; explanation: string; topic: string; subject: string };
  hi: { stem: string; options: string[]; explanation: string; topic: string; subject: string } | null;
}

/** Test metadata handed to the page. Questions are fetched from /api/tests/[id] when the student starts. */
export interface TestDefinition {
  id: string;
  title: string;
  kind: "topic" | "subject" | RawMockTest["kind"];
  description: string;
  durationMin: number;
  marksCorrect: number;
  marksWrong: number;
  questionCount: number;
  plannedCount: number;
}
