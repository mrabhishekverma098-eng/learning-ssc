import { parseYouTubeUrl, watchUrl } from "../youtube";

// Declarative config for the admin CRUD screens. Only `fields` (plain data) is sent to the browser;
// toRow/fromRow run on the server. Column names come only from this file, so they are safe to put in SQL.
// Bilingual model: every text field has an `_hi` twin in group "hi"; the form shows English and Hindi side by side.

export type RefKind = "subjects" | "topics" | "lessons";
export type FieldGroup = "meta" | "en" | "hi";

type Base = { name: string; label: string; required?: boolean; help?: string; group?: FieldGroup };
export type Field =
  | (Base & { type: "text" | "url" })
  | (Base & { type: "textarea" | "markdown"; rows?: number })
  | (Base & { type: "number"; step?: string })
  | (Base & { type: "select"; options: { value: string; label: string }[] })
  | (Base & { type: "ref"; ref: RefKind })
  | (Base & { type: "lines"; rows?: number })
  | (Base & { type: "json"; rows?: number });

export type Values = Record<string, string>;
type Row = Record<string, unknown>;

export interface EntityConfig {
  key: string;
  table: string;
  label: string;
  singular: string;
  description: string;
  fields: Field[];
  list: { name: string; label: string; ref?: RefKind }[];
  orderBy: string;
  sortable: boolean;
  hasStatus: boolean;
  /** has a hi_status column (missing | draft | reviewed) */
  hasHiStatus?: boolean;
  searchable: string[];
  toRow?: (v: Values) => Row | string;
  fromRow?: (r: Row) => Values;
}

const DIFFICULTY = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];
const STATUS = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
];
export const HI_STATUS = [
  { value: "missing", label: "Missing: Hindi not written" },
  { value: "draft", label: "Draft: shown with 'under review' notice" },
  { value: "reviewed", label: "Reviewed by subject expert" },
];
const LANGS = [
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi" },
  { value: "both", label: "Hindi + English" },
];
const status: Field = { name: "status", label: "Status", type: "select", options: STATUS, required: true, group: "meta" };
const hiStatus: Field = { name: "hi_status", label: "Hindi status", type: "select", options: HI_STATUS, required: true, group: "meta", help: "Only an expert-checked translation should be marked Reviewed." };
const sort: Field = { name: "sort", label: "Sort order", type: "number", help: "Lower numbers appear first", group: "meta" };
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Build an English field and its Hindi twin. */
function pair(name: string, label: string, type: "text" | "textarea" | "markdown" | "lines", opts: { required?: boolean; rows?: number; help?: string } = {}): Field[] {
  const en = { name, label, type, required: opts.required, help: opts.help, group: "en" as const, ...(type !== "text" ? { rows: opts.rows } : {}) } as Field;
  const hi = { name: `${name}_hi`, label: `${label} (हिन्दी)`, type, group: "hi" as const, ...(type !== "text" ? { rows: opts.rows } : {}) } as Field;
  return [en, hi];
}

/** Hindi status follows content: no Hindi text → missing; Hindi present but marked missing → draft. */
function autoHiStatus(v: Values, hiField: string) {
  const hasHi = (v[hiField] ?? "").trim().length > 0;
  if (!hasHi) return "missing";
  return v.hi_status === "missing" ? "draft" : v.hi_status;
}

export const ENTITIES: EntityConfig[] = [
  {
    key: "lessons",
    table: "lessons",
    label: "Lessons & notes",
    singular: "lesson",
    description: "Lesson pages: intro, objectives, quick notes, detailed theory, solved examples, applications, mistakes, exam tips, summary and checklist, each in English and Hindi. Markdown with $…$ math and ```diagram blocks.",
    hasHiStatus: true,
    fields: [
      { name: "topic_id", label: "Topic", type: "ref", ref: "topics", required: true, group: "meta" },
      { name: "slug", label: "URL slug", type: "text", required: true, help: "lowercase-with-dashes; becomes /en/lessons/<slug> and /hi/lessons/<slug>", group: "meta" },
      { name: "difficulty", label: "Difficulty", type: "select", options: DIFFICULTY, required: true, group: "meta" },
      { name: "minutes", label: "Reading time (min)", type: "number", required: true, group: "meta" },
      sort,
      status,
      hiStatus,
      ...pair("title", "Title", "text", { required: true }),
      ...pair("summary", "Summary", "textarea", { rows: 2, required: true }),
      ...pair("intro", "Introduction", "markdown", { rows: 5 }),
      ...pair("objectives", "Learning objectives", "lines", { rows: 4, help: "One per line" }),
      ...pair("prerequisites", "Prerequisites", "lines", { rows: 3, help: "One per line" }),
      ...pair("short_notes", "Quick revision notes", "markdown", { rows: 8 }),
      ...pair("body", "Detailed notes (theory, definitions, derivations)", "markdown", { rows: 18, required: true }),
      ...pair("examples", "Solved examples", "markdown", { rows: 10 }),
      ...pair("applications", "Practical applications", "markdown", { rows: 4 }),
      ...pair("mistakes", "Common mistakes", "markdown", { rows: 5 }),
      ...pair("tips", "Exam tips", "markdown", { rows: 4 }),
      ...pair("recap", "Chapter summary", "markdown", { rows: 4 }),
      ...pair("checklist", "Revision checklist", "lines", { rows: 5, help: "One item per line" }),
    ],
    list: [
      { name: "title", label: "Title" },
      { name: "topic_id", label: "Topic", ref: "topics" },
      { name: "hi_status", label: "Hindi" },
      { name: "status", label: "Status" },
    ],
    orderBy: "sort, id",
    sortable: true,
    hasStatus: true,
    searchable: ["title", "title_hi", "summary", "slug"],
    toRow: (v) => {
      if (!slugRe.test(v.slug)) return "Slug must be lowercase letters, numbers and dashes.";
      return { updated_at: new Date().toISOString().slice(0, 19).replace("T", " "), hi_status: autoHiStatus(v, "body_hi") };
    },
  },
  {
    key: "questions",
    table: "questions",
    label: "Question bank",
    singular: "question",
    description: "Bilingual MCQs: one row, one answer key, both languages. Quizzes and mocks draw from the bank automatically. Mark a question as a previous-year question (PYQ) only with its year and official source.",
    hasHiStatus: true,
    fields: [
      { name: "topic_id", label: "Topic", type: "ref", ref: "topics", required: true, group: "meta" },
      { name: "answer", label: "Correct option", type: "select", required: true, options: ["A", "B", "C", "D"].map((l, i) => ({ value: String(i), label: l })), group: "meta" },
      { name: "difficulty", label: "Difficulty", type: "select", options: DIFFICULTY, required: true, group: "meta" },
      {
        name: "kind",
        label: "Question type",
        type: "select",
        required: true,
        group: "meta",
        options: [
          { value: "concept", label: "Basic concept" },
          { value: "formula", label: "Formula-based" },
          { value: "numerical", label: "Numerical" },
          { value: "theory", label: "Theoretical" },
          { value: "application", label: "Application-based" },
          { value: "advanced", label: "Advanced practice" },
          { value: "exam-pattern", label: "Exam-pattern (original, modelled on recurring concepts)" },
        ],
      },
      { name: "source", label: "Source", type: "select", required: true, group: "meta", options: [{ value: "original", label: "Original (written for this portal)" }, { value: "pyq", label: "Verified previous-year question" }] },
      { name: "exam_year", label: "Exam year (PYQ only)", type: "number", group: "meta" },
      status,
      hiStatus,
      ...pair("stem", "Question", "textarea", { rows: 3, required: true }),
      { name: "option_a", label: "Option A", type: "text", required: true, group: "en" },
      { name: "option_a_hi", label: "विकल्प A", type: "text", group: "hi" },
      { name: "option_b", label: "Option B", type: "text", required: true, group: "en" },
      { name: "option_b_hi", label: "विकल्प B", type: "text", group: "hi" },
      { name: "option_c", label: "Option C", type: "text", required: true, group: "en" },
      { name: "option_c_hi", label: "विकल्प C", type: "text", group: "hi" },
      { name: "option_d", label: "Option D", type: "text", required: true, group: "en" },
      { name: "option_d_hi", label: "विकल्प D", type: "text", group: "hi" },
      ...pair("explanation", "Explanation", "textarea", { rows: 3, required: true }),
    ],
    list: [
      { name: "stem", label: "Question" },
      { name: "topic_id", label: "Topic", ref: "topics" },
      { name: "kind", label: "Type" },
      { name: "hi_status", label: "Hindi" },
      { name: "status", label: "Status" },
    ],
    orderBy: "id DESC",
    sortable: false,
    hasStatus: true,
    searchable: ["stem", "stem_hi", "explanation"],
    toRow: (v) => {
      const options = [v.option_a, v.option_b, v.option_c, v.option_d].map((o) => o.trim());
      if (new Set(options).size !== 4) return "All four English options must be different.";
      const hiOpts = [v.option_a_hi, v.option_b_hi, v.option_c_hi, v.option_d_hi].map((o) => (o ?? "").trim());
      const someHi = hiOpts.some(Boolean) || v.stem_hi?.trim();
      if (someHi && (!v.stem_hi?.trim() || hiOpts.some((o) => !o))) return "Hindi version incomplete: fill the Hindi question and all four Hindi options (or leave all Hindi fields empty).";
      if (v.source === "pyq" && !v.exam_year?.trim()) return "A previous-year question needs its exam year.";
      return {
        options: JSON.stringify(options),
        options_hi: someHi ? JSON.stringify(hiOpts) : "[]",
        exam_year: v.source === "pyq" ? Number(v.exam_year) : null,
        hi_status: autoHiStatus(v, "stem_hi"),
      };
    },
    fromRow: (r) => {
      const parse = (x: unknown) => {
        try {
          return JSON.parse(String(x)) as string[];
        } catch {
          return [];
        }
      };
      const o = parse(r.options);
      const h = parse(r.options_hi);
      return {
        option_a: o[0] ?? "", option_b: o[1] ?? "", option_c: o[2] ?? "", option_d: o[3] ?? "",
        option_a_hi: h[0] ?? "", option_b_hi: h[1] ?? "", option_c_hi: h[2] ?? "", option_d_hi: h[3] ?? "",
        exam_year: r.exam_year === null || r.exam_year === undefined ? "" : String(r.exam_year),
      };
    },
  },
  {
    key: "videos",
    table: "videos",
    label: "YouTube videos",
    singular: "video",
    description: "Attach YouTube videos or playlists to a subject, topic or lesson. Paste any YouTube URL; the ID, embed URL and thumbnail are derived. Run `npm run videos:verify` to check every video is public and embeddable.",
    fields: [
      { name: "url", label: "YouTube URL", type: "url", required: true, help: "watch, youtu.be, shorts, embed or playlist URL", group: "meta" },
      { name: "subject_id", label: "Subject", type: "ref", ref: "subjects", required: true, group: "meta" },
      { name: "topic_id", label: "Topic (optional)", type: "ref", ref: "topics", group: "meta" },
      { name: "lesson_id", label: "Lesson (optional)", type: "ref", ref: "lessons", group: "meta" },
      { name: "language", label: "Language of the video", type: "select", required: true, options: [{ value: "en", label: "English" }, { value: "hi", label: "Hindi" }, { value: "mixed", label: "Hindi + English mix" }], group: "meta" },
      { name: "channel", label: "Channel name", type: "text", required: true, group: "meta" },
      { name: "duration", label: "Duration", type: "text", help: "e.g. 54 min", group: "meta" },
      { name: "difficulty", label: "Difficulty", type: "select", options: DIFFICULTY, required: true, group: "meta" },
      { name: "license", label: "Licence / permission", type: "text", help: "e.g. NPTEL (CC BY-SA). Embed only videos you are allowed to.", group: "meta" },
      { name: "last_verified", label: "Last verified (YYYY-MM-DD)", type: "text", group: "meta" },
      sort,
      status,
      ...pair("title", "Title", "text", { required: true }),
      ...pair("description", "Description", "textarea", { rows: 3 }),
    ],
    list: [
      { name: "title", label: "Title" },
      { name: "subject_id", label: "Subject", ref: "subjects" },
      { name: "language", label: "Lang" },
      { name: "last_verified", label: "Verified" },
      { name: "status", label: "Status" },
    ],
    orderBy: "sort, id",
    sortable: true,
    hasStatus: true,
    searchable: ["title", "title_hi", "channel", "description"],
    toRow: (v) => {
      const p = parseYouTubeUrl(v.url);
      if (!p) return "That doesn't look like a YouTube video or playlist URL.";
      return { youtube_id: p.id, kind: p.kind };
    },
    fromRow: (r) => ({ url: watchUrl(String(r.youtube_id), r.kind === "playlist" ? "playlist" : "video") }),
  },
  {
    key: "resources",
    table: "resources",
    label: "Resources & PDFs",
    singular: "resource",
    description: "External links: official sites, standards, free courses, PDFs, question banks and paid platforms. Link and summarise; never re-host copyrighted material.",
    fields: [
      { name: "url", label: "Link", type: "url", required: true, group: "meta" },
      { name: "source", label: "Source / platform", type: "text", required: true, group: "meta" },
      {
        name: "type",
        label: "Type",
        type: "select",
        required: true,
        group: "meta",
        options: [
          { value: "official", label: "Official" },
          { value: "standard-code", label: "Standard / code" },
          { value: "course", label: "Online course / lectures" },
          { value: "textbook", label: "Textbook / reference book" },
          { value: "video-channel", label: "Video channel" },
          { value: "pdf", label: "PDF" },
          { value: "notes", label: "Study notes" },
          { value: "formula-sheet", label: "Formula sheet" },
          { value: "question-bank", label: "Question bank / practice problems" },
          { value: "pyq-papers", label: "Previous-year papers" },
          { value: "practice", label: "Practice / coaching" },
          { value: "reference", label: "Reference" },
        ],
      },
      { name: "subject_id", label: "Subject (blank = all)", type: "ref", ref: "subjects", group: "meta" },
      { name: "topic_id", label: "Topic (optional)", type: "ref", ref: "topics", group: "meta" },
      { name: "language", label: "Language", type: "select", required: true, options: LANGS, group: "meta" },
      { name: "difficulty", label: "Difficulty", type: "select", options: DIFFICULTY, required: true, group: "meta" },
      { name: "access", label: "Access", type: "select", required: true, options: [{ value: "free", label: "Free" }, { value: "paid", label: "Paid" }], group: "meta" },
      { name: "license", label: "Licence / copyright", type: "text", group: "meta" },
      { name: "last_verified", label: "Last verified (YYYY-MM-DD)", type: "text", group: "meta" },
      sort,
      status,
      ...pair("title", "Title", "text", { required: true }),
      ...pair("description", "Short description", "textarea", { rows: 3, required: true }),
    ],
    list: [
      { name: "title", label: "Title" },
      { name: "source", label: "Source" },
      { name: "language", label: "Lang" },
      { name: "access", label: "Access" },
      { name: "status", label: "Status" },
    ],
    orderBy: "sort, id",
    sortable: true,
    hasStatus: true,
    searchable: ["title", "title_hi", "source", "description"],
  },
  {
    key: "formulas",
    table: "formulas",
    label: "Formulas",
    singular: "formula",
    description: "Formula-sheet entries per topic, written in LaTeX (rendered with KaTeX). The formula itself is language-neutral; name and note are bilingual.",
    fields: [
      { name: "topic_id", label: "Topic", type: "ref", ref: "topics", required: true, group: "meta" },
      { name: "latex", label: "LaTeX", type: "textarea", rows: 2, required: true, help: "e.g. \\frac{wL^2}{8}", group: "meta" },
      sort,
      ...pair("name", "Name", "text", { required: true }),
      ...pair("note", "Note", "text"),
    ],
    list: [
      { name: "name", label: "Name" },
      { name: "topic_id", label: "Topic", ref: "topics" },
      { name: "name_hi", label: "Hindi name" },
    ],
    orderBy: "sort, id",
    sortable: true,
    hasStatus: false,
    searchable: ["name", "name_hi", "latex", "note"],
  },
  {
    key: "glossary",
    table: "glossary",
    label: "Glossary",
    singular: "term",
    description: "The bilingual Civil Engineering terminology used across all Hindi content. Keep lesson and question Hindi consistent with these terms.",
    fields: [
      { name: "subject_id", label: "Subject", type: "ref", ref: "subjects", group: "meta" },
      sort,
      { name: "term_en", label: "English term", type: "text", required: true, group: "en" },
      { name: "term_hi", label: "हिन्दी शब्द", type: "text", required: true, group: "hi" },
      { name: "definition_en", label: "Definition", type: "textarea", rows: 2, group: "en" },
      { name: "definition_hi", label: "परिभाषा", type: "textarea", rows: 2, group: "hi" },
    ],
    list: [
      { name: "term_en", label: "English" },
      { name: "term_hi", label: "Hindi" },
      { name: "subject_id", label: "Subject", ref: "subjects" },
    ],
    orderBy: "term_en COLLATE NOCASE",
    sortable: false,
    hasStatus: false,
    searchable: ["term_en", "term_hi", "definition_en"],
  },
  {
    key: "mock_tests",
    table: "mock_tests",
    label: "Mock tests",
    singular: "mock test",
    description: "Blueprint-based tests: choose marking, duration and how many questions to draw from each subject.",
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true, help: "Test URL becomes /<lang>/test/mock-<slug>", group: "meta" },
      {
        name: "kind",
        label: "Kind",
        type: "select",
        required: true,
        group: "meta",
        options: [
          { value: "mixed", label: "Mixed / mini mock" },
          { value: "full-paper-1", label: "Full Paper I" },
          { value: "full-paper-2", label: "Full Paper II" },
          { value: "subject", label: "Subject" },
        ],
      },
      { name: "duration_min", label: "Duration (minutes)", type: "number", required: true, group: "meta" },
      { name: "marks_correct", label: "Marks per correct answer", type: "number", step: "0.01", required: true, group: "meta" },
      { name: "marks_wrong", label: "Marks deducted per wrong answer", type: "number", step: "0.01", required: true, group: "meta" },
      { name: "blueprint", label: "Blueprint (JSON)", type: "json", rows: 8, help: '[{"subject":"solid-mechanics","count":10}, …] using subject slugs', group: "meta" },
      sort,
      status,
      ...pair("title", "Title", "text", { required: true }),
      ...pair("description", "Description", "textarea", { rows: 2 }),
    ],
    list: [
      { name: "title", label: "Title" },
      { name: "kind", label: "Kind" },
      { name: "duration_min", label: "Minutes" },
      { name: "status", label: "Status" },
    ],
    orderBy: "sort, id",
    sortable: true,
    hasStatus: true,
    searchable: ["title", "slug"],
    toRow: (v) => {
      if (!slugRe.test(v.slug)) return "Slug must be lowercase letters, numbers and dashes.";
      try {
        const bp = JSON.parse(v.blueprint || "[]");
        if (!Array.isArray(bp) || !bp.every((b) => typeof b?.subject === "string" && Number.isInteger(b?.count) && b.count > 0))
          return 'Blueprint must be a list like [{"subject":"surveying","count":5}].';
      } catch {
        return "Blueprint is not valid JSON.";
      }
      return {};
    },
  },
  {
    key: "announcements",
    table: "announcements",
    label: "Announcements",
    singular: "announcement",
    description: "Shown in Latest updates on the home page. Pinned items appear first.",
    fields: [
      { name: "url", label: "Link (optional)", type: "text", help: "Internal path like /exam (language is added automatically) or a full https:// URL", group: "meta" },
      { name: "pinned", label: "Pinned", type: "select", options: [{ value: "0", label: "No" }, { value: "1", label: "Yes" }], required: true, group: "meta" },
      ...pair("title", "Title", "text", { required: true }),
      ...pair("body", "Body", "textarea", { rows: 3 }),
    ],
    list: [
      { name: "title", label: "Title" },
      { name: "pinned", label: "Pinned" },
      { name: "created_at", label: "Created" },
    ],
    orderBy: "pinned DESC, created_at DESC, id DESC",
    sortable: false,
    hasStatus: false,
    searchable: ["title", "title_hi", "body"],
  },
  {
    key: "topics",
    table: "topics",
    label: "Topics",
    singular: "topic",
    description: "Chapters inside a subject. Syllabus-managed: names, subtopics, status and official mapping are re-applied from the seed when a new syllabus version is released.",
    fields: [
      { name: "subject_id", label: "Subject", type: "ref", ref: "subjects", required: true, group: "meta" },
      { name: "slug", label: "Slug", type: "text", required: true, help: "Unique across the site", group: "meta" },
      { name: "syllabus_status", label: "Syllabus status", type: "select", required: true, options: [{ value: "core", label: "Core (in the official notice)" }, { value: "supplementary", label: "Supplementary (beyond the notice)" }], group: "meta" },
      { name: "official_ref", label: "Official syllabus line", type: "textarea", rows: 2, group: "meta" },
      sort,
      ...pair("name", "Name", "text", { required: true }),
      ...pair("overview", "Overview", "textarea", { rows: 3, required: true }),
      ...pair("subtopics", "Subtopics", "lines", { rows: 6, help: "One per line (Hindi list must have the same number of lines)" }),
    ],
    list: [
      { name: "name", label: "Name" },
      { name: "subject_id", label: "Subject", ref: "subjects" },
      { name: "syllabus_status", label: "Syllabus" },
    ],
    orderBy: "subject_id, sort, id",
    sortable: true,
    hasStatus: false,
    searchable: ["name", "name_hi", "overview", "slug"],
  },
  {
    key: "subjects",
    table: "subjects",
    label: "Subjects / courses",
    singular: "subject",
    description: "Top-level courses. Paper I subjects use section reasoning/awareness; Civil subjects use civil.",
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true, group: "meta" },
      { name: "paper", label: "Paper", type: "select", required: true, options: [{ value: "I", label: "Paper I only" }, { value: "I+II", label: "Paper I Part-A + Paper II" }], group: "meta" },
      {
        name: "section",
        label: "Section",
        type: "select",
        required: true,
        group: "meta",
        options: [
          { value: "reasoning", label: "Reasoning" },
          { value: "awareness", label: "General Awareness" },
          { value: "civil", label: "Civil Engineering" },
        ],
      },
      { name: "priority", label: "Study priority", type: "select", required: true, options: ["High", "Medium", "Low"].map((p) => ({ value: p, label: p })), group: "meta" },
      sort,
      ...pair("name", "Name", "text", { required: true }),
      ...pair("description", "Description", "textarea", { rows: 3, required: true }),
    ],
    list: [
      { name: "name", label: "Name" },
      { name: "name_hi", label: "Hindi" },
      { name: "priority", label: "Priority" },
    ],
    orderBy: "sort, id",
    sortable: true,
    hasStatus: false,
    searchable: ["name", "name_hi", "slug", "description"],
  },
  {
    key: "syllabus_versions",
    table: "syllabus_versions",
    label: "Syllabus versions",
    singular: "syllabus version",
    description: "Record of every official notice the syllabus was verified against. When SSC publishes a new notice, add a version here and update the seed syllabus (see docs/03-content-workflow.md).",
    fields: [
      { name: "code", label: "Code", type: "text", required: true, help: "e.g. v2-je-2027-notice", group: "meta" },
      { name: "title", label: "Title", type: "text", required: true, group: "meta" },
      { name: "exam_year", label: "Exam year", type: "number", required: true, group: "meta" },
      { name: "notice_date", label: "Notice date (YYYY-MM-DD)", type: "text", required: true, group: "meta" },
      { name: "source_url", label: "Official source URL", type: "url", required: true, group: "meta" },
      { name: "is_current", label: "Current version", type: "select", required: true, options: [{ value: "0", label: "No" }, { value: "1", label: "Yes" }], group: "meta" },
      { name: "notes", label: "Notes", type: "textarea", rows: 4, group: "meta" },
    ],
    list: [
      { name: "title", label: "Title" },
      { name: "notice_date", label: "Notice date" },
      { name: "is_current", label: "Current" },
    ],
    orderBy: "notice_date DESC, id DESC",
    sortable: false,
    hasStatus: false,
    searchable: ["title", "code"],
  },
];

export const entityByKey = (key: string) => ENTITIES.find((e) => e.key === key);

/** Form fields that are not DB columns (folded into JSON columns by toRow). */
export const VIRTUAL_FIELDS: Record<string, string[]> = {
  questions: ["option_a", "option_b", "option_c", "option_d", "option_a_hi", "option_b_hi", "option_c_hi", "option_d_hi"],
  videos: ["url"],
};
