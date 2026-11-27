// npm run db:reset           → delete the database and rebuild it from the seed files
// npm run db:sync            → keep the database, apply migrations and sync new seed content (admin edits are kept)
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { applySchema, seedFingerprint, syncSeed } from "../src/lib/seed/run.ts";

const syncOnly = process.argv.includes("--sync");
const dbPath = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "portal.db");
if (!syncOnly) for (const suffix of ["", "-wal", "-shm"]) fs.rmSync(dbPath + suffix, { force: true });
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec("PRAGMA foreign_keys = ON;");
db.exec("BEGIN");
applySchema(db);
const { inserted } = syncSeed(db);
db.prepare("INSERT INTO meta (key, value) VALUES ('seed_fingerprint', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(seedFingerprint());
db.exec("COMMIT");

const count = (table: string) => (db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }).n;
const hi = (table: string) => (db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE hi_status != 'missing'`).get() as { n: number }).n;
console.log(`${syncOnly ? "Synced" : "Seeded"} ${dbPath}`);
for (const t of ["subjects", "topics", "lessons", "formulas", "questions", "videos", "resources", "mock_tests", "announcements", "glossary", "syllabus_versions", "syllabus_changes"]) {
  const extra = t === "lessons" || t === "questions" ? `  (Hindi: ${hi(t)})` : "";
  console.log(`  ${t.padEnd(18)} ${String(count(t)).padStart(4)}${inserted[t] ? `  +${inserted[t]} new` : ""}${extra}`);
}
const supp = (db.prepare("SELECT COUNT(*) AS n FROM topics WHERE syllabus_status = 'supplementary'").get() as { n: number }).n;
console.log(`  core topics: ${count("topics") - supp}, supplementary: ${supp}`);
db.close();
