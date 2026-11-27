// Ordered, append-only schema migrations. Never edit a migration that has shipped; add a new one.
// Applied migrations are recorded in schema_migrations. Runs on every server start (cheap no-op when current).

export interface Migration {
  id: number;
  name: string;
  sql: string;
}

const col = (table: string, name: string, def: string) => `ALTER TABLE ${table} ADD COLUMN ${name} ${def};`;
const TXT = "TEXT NOT NULL DEFAULT ''";
const JSONARR = "TEXT NOT NULL DEFAULT '[]'";

export const MIGRATIONS: Migration[] = [
  {
    id: 1,
    name: "bilingual content, syllabus versioning, glossary",
    sql: [
      "CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);",
      // subjects
      col("subjects", "name_hi", TXT),
      col("subjects", "description_hi", TXT),
      // topics + syllabus mapping
      col("topics", "name_hi", TXT),
      col("topics", "overview_hi", TXT),
      col("topics", "subtopics_hi", JSONARR),
      col("topics", "syllabus_status", "TEXT NOT NULL DEFAULT 'core'"),
      col("topics", "official_ref", TXT),
      col("topics", "syllabus_version_id", "INTEGER"),
      // lessons: new structured sections + Hindi for every text field
      ...["intro", "applications", "tips", "recap"].map((c) => col("lessons", c, TXT)),
      ...["objectives", "prerequisites"].map((c) => col("lessons", c, JSONARR)),
      ...["title", "summary", "intro", "short_notes", "body", "examples", "applications", "mistakes", "tips", "recap"].map((c) => col("lessons", `${c}_hi`, TXT)),
      ...["objectives", "prerequisites", "checklist"].map((c) => col("lessons", `${c}_hi`, JSONARR)),
      col("lessons", "hi_status", "TEXT NOT NULL DEFAULT 'missing'"), // missing | draft | reviewed
      // formulas
      col("formulas", "name_hi", TXT),
      col("formulas", "note_hi", TXT),
      // questions
      col("questions", "qkey", "TEXT"),
      col("questions", "stem_hi", TXT),
      col("questions", "options_hi", JSONARR),
      col("questions", "explanation_hi", TXT),
      col("questions", "hi_status", "TEXT NOT NULL DEFAULT 'missing'"),
      col("questions", "source", "TEXT NOT NULL DEFAULT 'original'"), // original | pyq
      col("questions", "exam_year", "INTEGER"),
      col("questions", "marks", "REAL NOT NULL DEFAULT 1"),
      col("questions", "negative_marks", "REAL NOT NULL DEFAULT 0.25"),
      "UPDATE questions SET kind = 'exam-pattern' WHERE kind = 'pyq-style';",
      "CREATE UNIQUE INDEX IF NOT EXISTS idx_questions_qkey ON questions(qkey) WHERE qkey IS NOT NULL;",
      // videos & resources
      col("videos", "language", "TEXT NOT NULL DEFAULT 'en'"),
      col("videos", "title_hi", TXT),
      col("videos", "description_hi", TXT),
      col("videos", "last_verified", TXT),
      col("resources", "language", "TEXT NOT NULL DEFAULT 'en'"),
      col("resources", "title_hi", TXT),
      col("resources", "description_hi", TXT),
      col("resources", "last_verified", TXT),
      // tests & announcements
      col("mock_tests", "title_hi", TXT),
      col("mock_tests", "description_hi", TXT),
      col("announcements", "title_hi", TXT),
      col("announcements", "body_hi", TXT),
      // glossary
      `CREATE TABLE IF NOT EXISTS glossary (
         id INTEGER PRIMARY KEY,
         term_en TEXT NOT NULL UNIQUE,
         term_hi TEXT NOT NULL,
         definition_en TEXT NOT NULL DEFAULT '',
         definition_hi TEXT NOT NULL DEFAULT '',
         subject_id INTEGER REFERENCES subjects(id) ON DELETE SET NULL,
         sort INTEGER NOT NULL DEFAULT 0
       );`,
      // syllabus versions
      `CREATE TABLE IF NOT EXISTS syllabus_versions (
         id INTEGER PRIMARY KEY,
         code TEXT NOT NULL UNIQUE,
         title TEXT NOT NULL,
         exam_year INTEGER NOT NULL,
         notice_date TEXT NOT NULL,
         source_url TEXT NOT NULL,
         notes TEXT NOT NULL DEFAULT '',
         is_current INTEGER NOT NULL DEFAULT 0,
         created_at TEXT NOT NULL DEFAULT (datetime('now'))
       );`,
      `CREATE TABLE IF NOT EXISTS syllabus_changes (
         id INTEGER PRIMARY KEY,
         version_id INTEGER NOT NULL REFERENCES syllabus_versions(id) ON DELETE CASCADE,
         change_type TEXT NOT NULL,
         topic_slug TEXT NOT NULL,
         detail TEXT NOT NULL,
         UNIQUE(version_id, change_type, topic_slug)
       );`,
    ].join("\n"),
  },
  {
    id: 2,
    name: "student accounts and cloud progress (prepared for Phase 2, not yet used by the UI)",
    sql: `
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,                       -- uuid
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        name TEXT NOT NULL DEFAULT '',
        role TEXT NOT NULL DEFAULT 'student',      -- admin | editor | reviewer | student
        preferred_lang TEXT NOT NULL DEFAULT 'en',
        exam_date TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS sessions (
        token_hash TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        expires_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS user_progress (
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        lesson_slug TEXT NOT NULL,
        completed_at TEXT,
        last_visited_at TEXT,
        PRIMARY KEY (user_id, lesson_slug)
      );
      CREATE TABLE IF NOT EXISTS user_bookmarks (
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        bookmark_key TEXT NOT NULL,
        title TEXT NOT NULL,
        href TEXT NOT NULL,
        type TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, bookmark_key)
      );
      CREATE TABLE IF NOT EXISTS user_notes (
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        lesson_slug TEXT NOT NULL,
        body TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (user_id, lesson_slug)
      );
      CREATE TABLE IF NOT EXISTS test_attempts (
        id TEXT PRIMARY KEY,                        -- same uuid the browser generates
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        test_id TEXT NOT NULL,
        title TEXT NOT NULL,
        started_at TEXT NOT NULL,
        finished_at TEXT NOT NULL,
        duration_sec INTEGER NOT NULL,
        marks_correct REAL NOT NULL,
        marks_wrong REAL NOT NULL,
        score REAL NOT NULL
      );
      CREATE TABLE IF NOT EXISTS attempt_answers (
        attempt_id TEXT NOT NULL REFERENCES test_attempts(id) ON DELETE CASCADE,
        question_id INTEGER NOT NULL,
        chosen INTEGER,
        is_correct INTEGER NOT NULL,
        marked INTEGER NOT NULL DEFAULT 0,
        time_spent_sec INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (attempt_id, question_id)
      );
      CREATE INDEX IF NOT EXISTS idx_attempts_user ON test_attempts(user_id, finished_at);
      CREATE INDEX IF NOT EXISTS idx_answers_question ON attempt_answers(question_id);
    `,
  },
];
