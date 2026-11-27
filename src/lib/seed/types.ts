// Seed-data shapes. Seed files use only relative ".ts" imports so they can be run
// directly by Node's type stripping (see scripts/db-reset.ts).
//
// Bilingual model: English fields sit at the top level (backward compatible); Hindi lives in an
// optional `hi` object with the same keys. Both languages share one row, one ID and one answer key.

export type SeedDifficulty = "beginner" | "intermediate" | "advanced";

export interface SeedTopic {
  slug: string;
  name: string;
  overview: string;
  subtopics: string[];
  /** core = in the official SSC JE syllabus; supplementary = useful background, not in the notice */
  status?: "core" | "supplementary";
  /** The official syllabus wording this topic maps to (Notice 02.09.2026, Section 14.3.1 / 14.2). */
  official?: string;
  hi?: { name: string; overview: string; subtopics: string[] };
}

export interface SeedSubject {
  slug: string;
  name: string;
  paper: "I" | "I+II";
  section: "reasoning" | "awareness" | "civil";
  priority: "High" | "Medium" | "Low";
  description: string;
  hi?: { name: string; description: string };
  topics: SeedTopic[];
}

/** All the text sections of a lesson, in one language. */
export interface SeedLessonText {
  title: string;
  summary: string;
  intro?: string; // markdown
  objectives?: string[];
  prerequisites?: string[];
  shortNotes: string; // quick revision notes (markdown)
  body: string; // detailed theory, definitions, concepts, derivations (markdown + KaTeX)
  examples: string; // step-by-step solved numericals (markdown)
  applications?: string; // practical civil-engineering applications (markdown)
  mistakes: string; // markdown
  tips?: string; // exam-oriented tips (markdown)
  recap?: string; // chapter summary (markdown)
  checklist: string[];
}

export interface SeedLesson extends SeedLessonText {
  topic: string; // topic slug
  slug: string;
  difficulty: SeedDifficulty;
  minutes: number;
  hi?: SeedLessonText;
}

export interface SeedFormula {
  topic: string;
  name: string;
  latex: string;
  note?: string;
  hi?: { name: string; note?: string };
}

export type SeedQuestionKind =
  | "concept"
  | "formula"
  | "numerical"
  | "theory"
  | "application"
  | "advanced"
  | "exam-pattern"
  /** legacy label, normalised to exam-pattern on import */
  | "pyq-style";

export interface SeedQuestion {
  topic: string;
  stem: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: SeedDifficulty;
  kind: SeedQuestionKind;
  /** "original" unless this is a verified previous-year question with year and source. */
  source?: "original" | "pyq";
  examYear?: number;
  hi?: { stem: string; options: [string, string, string, string]; explanation: string };
}

export interface SeedVideo {
  subject: string;
  topic?: string;
  title: string;
  url: string;
  channel: string;
  duration?: string;
  description: string;
  difficulty: SeedDifficulty;
  license: string;
  language?: "en" | "hi" | "mixed";
  /** date the video was checked as public + embeddable (YYYY-MM-DD) */
  verified?: string;
  hi?: { title: string; description: string };
}

export type SeedResourceType =
  | "official"
  | "standard-code"
  | "course"
  | "textbook"
  | "video-channel"
  | "practice"
  | "reference"
  | "pdf"
  | "notes"
  | "formula-sheet"
  | "question-bank"
  | "pyq-papers";

export interface SeedResource {
  subject?: string;
  topic?: string;
  title: string;
  source: string;
  type: SeedResourceType;
  description: string;
  url: string;
  difficulty: SeedDifficulty;
  access: "free" | "paid";
  license: string;
  language?: "en" | "hi" | "both";
  lastVerified?: string;
  hi?: { title: string; description: string };
}

export interface SeedMockTest {
  slug: string;
  title: string;
  kind: "full-paper-1" | "full-paper-2" | "subject" | "mixed";
  description: string;
  durationMin: number;
  marksCorrect: number;
  marksWrong: number;
  blueprint: { subject: string; count: number }[];
  hi?: { title: string; description: string };
}

export interface SeedGlossaryTerm {
  en: string;
  hi: string;
  subject?: string;
  defEn?: string;
  defHi?: string;
}

export interface SeedSyllabusVersion {
  code: string;
  title: string;
  examYear: number;
  noticeDate: string; // YYYY-MM-DD
  sourceUrl: string;
  notes: string;
  isCurrent: boolean;
  changes: { type: "added" | "renamed" | "moved" | "supplementary" | "expanded" | "merged" | "verified"; topic: string; detail: string }[];
}
