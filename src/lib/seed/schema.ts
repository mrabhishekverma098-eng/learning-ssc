// SQLite schema for the MVP (content + admin). Learner data (progress, bookmarks, attempts) lives in
// the browser in the MVP. See docs/02-architecture.md for the full multi-user Postgres schema.

export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS subjects (
  id          INTEGER PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  paper       TEXT NOT NULL,                 -- 'I' or 'I+II'
  section     TEXT NOT NULL,                 -- reasoning | awareness | civil
  priority    TEXT NOT NULL DEFAULT 'Medium',
  description TEXT NOT NULL DEFAULT '',
  sort        INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS topics (
  id          INTEGER PRIMARY KEY,
  subject_id  INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  overview    TEXT NOT NULL DEFAULT '',
  subtopics   TEXT NOT NULL DEFAULT '[]',    -- JSON array of strings
  sort        INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_topics_subject ON topics(subject_id);

CREATE TABLE IF NOT EXISTS lessons (
  id          INTEGER PRIMARY KEY,
  topic_id    INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  summary     TEXT NOT NULL DEFAULT '',
  difficulty  TEXT NOT NULL DEFAULT 'beginner',
  minutes     INTEGER NOT NULL DEFAULT 20,
  short_notes TEXT NOT NULL DEFAULT '',
  body        TEXT NOT NULL DEFAULT '',
  examples    TEXT NOT NULL DEFAULT '',
  mistakes    TEXT NOT NULL DEFAULT '',
  checklist   TEXT NOT NULL DEFAULT '[]',    -- JSON array of strings
  status      TEXT NOT NULL DEFAULT 'draft', -- draft | published
  sort        INTEGER NOT NULL DEFAULT 0,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_lessons_topic ON lessons(topic_id);

CREATE TABLE IF NOT EXISTS formulas (
  id        INTEGER PRIMARY KEY,
  topic_id  INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  name      TEXT NOT NULL,
  latex     TEXT NOT NULL,
  note      TEXT NOT NULL DEFAULT '',
  sort      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_formulas_topic ON formulas(topic_id);

CREATE TABLE IF NOT EXISTS videos (
  id          INTEGER PRIMARY KEY,
  subject_id  INTEGER REFERENCES subjects(id) ON DELETE SET NULL,
  topic_id    INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  lesson_id   INTEGER REFERENCES lessons(id) ON DELETE SET NULL,
  title       TEXT NOT NULL,
  youtube_id  TEXT NOT NULL,
  kind        TEXT NOT NULL DEFAULT 'video', -- video | playlist
  channel     TEXT NOT NULL DEFAULT '',
  duration    TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  difficulty  TEXT NOT NULL DEFAULT 'beginner',
  license     TEXT NOT NULL DEFAULT '',
  sort        INTEGER NOT NULL DEFAULT 0,
  status      TEXT NOT NULL DEFAULT 'published'
);

CREATE TABLE IF NOT EXISTS resources (
  id          INTEGER PRIMARY KEY,
  subject_id  INTEGER REFERENCES subjects(id) ON DELETE SET NULL,
  topic_id    INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  title       TEXT NOT NULL,
  source      TEXT NOT NULL DEFAULT '',
  type        TEXT NOT NULL DEFAULT 'reference',
  description TEXT NOT NULL DEFAULT '',
  url         TEXT NOT NULL,
  difficulty  TEXT NOT NULL DEFAULT 'beginner',
  access      TEXT NOT NULL DEFAULT 'free',  -- free | paid
  license     TEXT NOT NULL DEFAULT '',
  sort        INTEGER NOT NULL DEFAULT 0,
  status      TEXT NOT NULL DEFAULT 'published'
);

CREATE TABLE IF NOT EXISTS questions (
  id          INTEGER PRIMARY KEY,
  topic_id    INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  stem        TEXT NOT NULL,
  options     TEXT NOT NULL,                 -- JSON array of 4 strings
  answer      INTEGER NOT NULL,              -- 0-based index into options
  explanation TEXT NOT NULL DEFAULT '',
  difficulty  TEXT NOT NULL DEFAULT 'beginner',
  kind        TEXT NOT NULL DEFAULT 'concept', -- concept | numerical | pyq-style
  status      TEXT NOT NULL DEFAULT 'published'
);
CREATE INDEX IF NOT EXISTS idx_questions_topic ON questions(topic_id);

CREATE TABLE IF NOT EXISTS mock_tests (
  id            INTEGER PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE,
  title         TEXT NOT NULL,
  kind          TEXT NOT NULL DEFAULT 'mixed',
  description   TEXT NOT NULL DEFAULT '',
  duration_min  INTEGER NOT NULL DEFAULT 30,
  marks_correct REAL NOT NULL DEFAULT 1,
  marks_wrong   REAL NOT NULL DEFAULT 0.25,  -- marks deducted per wrong answer
  blueprint     TEXT NOT NULL DEFAULT '[]',  -- JSON [{subject, count}]
  status        TEXT NOT NULL DEFAULT 'published',
  sort          INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS announcements (
  id          INTEGER PRIMARY KEY,
  title       TEXT NOT NULL,
  body        TEXT NOT NULL DEFAULT '',
  url         TEXT NOT NULL DEFAULT '',
  pinned      INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
`;
