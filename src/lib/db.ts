import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { applySchema, syncIfChanged } from "./seed/run.ts";

// Single SQLite connection per server process, using Node's built-in driver (no native deps).
// On first use: apply the base schema + pending migrations, then sync seed content if it changed.
// Concurrent processes (e.g. parallel build workers) are serialised by BEGIN IMMEDIATE + busy timeout.

const DB_PATH = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "portal.db");

const globalForDb = globalThis as unknown as { __sscDb?: DatabaseSync };

function open(): DatabaseSync {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA busy_timeout = 15000; PRAGMA foreign_keys = ON;");
  try {
    db.exec("PRAGMA journal_mode = WAL;");
  } catch {
    // WAL can fail on some network filesystems; the default journal is fine.
  }
  db.exec("BEGIN IMMEDIATE");
  try {
    applySchema(db);
    syncIfChanged(db);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
  return db;
}

export function getDb(): DatabaseSync {
  if (!globalForDb.__sscDb) globalForDb.__sscDb = open();
  return globalForDb.__sscDb;
}
