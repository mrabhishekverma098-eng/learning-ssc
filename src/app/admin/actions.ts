"use server";

import { updateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, checkPassword, isAdmin, sessionToken } from "@/lib/admin/auth";
import { entityByKey, VIRTUAL_FIELDS, type Values } from "@/lib/admin/entities";
import { CONTENT_TAG } from "@/lib/content";
import { getDb } from "@/lib/db";

export type FormState = { error?: string } | undefined;
type Cell = string | number | null;

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const pw = String(fd.get("password") ?? "");
  if (!checkPassword(pw)) return { error: "Incorrect password, or ADMIN_PASSWORD isn't configured on this server." };
  (await cookies()).set(ADMIN_COOKIE, sessionToken()!, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

async function guard() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function saveEntity(key: string, _prev: FormState, fd: FormData): Promise<FormState> {
  if (!(await isAdmin())) return { error: "Your session has expired. Log in again in another tab, then save." };
  const cfg = entityByKey(key);
  if (!cfg) return { error: "Unknown content type." };

  const id = Number(fd.get("id") || 0);
  const values: Values = {};
  for (const f of cfg.fields) values[f.name] = String(fd.get(f.name) ?? "").replace(/\r\n/g, "\n");

  for (const f of cfg.fields) {
    const v = values[f.name].trim();
    if ("required" in f && f.required && !v) return { error: `${f.label} is required.` };
    if (!v) continue;
    if (f.type === "number" && !Number.isFinite(Number(v))) return { error: `${f.label} must be a number.` };
    if (f.type === "url" && !/^https?:\/\//i.test(v)) return { error: `${f.label} must start with http:// or https://` };
    if (f.type === "select" && !f.options.some((o) => o.value === v)) return { error: `${f.label} has an invalid value.` };
    if (f.type === "ref" && !Number.isInteger(Number(v))) return { error: `${f.label} is invalid.` };
    if (f.type === "json") {
      try {
        JSON.parse(v);
      } catch {
        return { error: `${f.label} is not valid JSON.` };
      }
    }
  }

  const extra = cfg.toRow ? cfg.toRow(values) : {};
  if (typeof extra === "string") return { error: extra };

  const virtual = new Set(VIRTUAL_FIELDS[key] ?? []);
  const row: Record<string, Cell> = {};
  for (const f of cfg.fields) {
    if (virtual.has(f.name)) continue;
    const v = values[f.name];
    if (f.type === "number") row[f.name] = v.trim() === "" ? 0 : Number(v);
    else if (f.type === "ref") row[f.name] = v.trim() ? Number(v) : null;
    else if (f.type === "lines") row[f.name] = JSON.stringify(v.split("\n").map((s) => s.trim()).filter(Boolean));
    else if (f.type === "json") row[f.name] = v.trim() ? JSON.stringify(JSON.parse(v)) : "[]";
    else if (f.type === "markdown" || f.type === "textarea") row[f.name] = v.replace(/\s+$/, "").replace(/^\n+/, "");
    else row[f.name] = v.trim();
  }
  Object.assign(row, extra as Record<string, Cell>);

  const cols = Object.keys(row);
  const db = getDb();
  try {
    if (id) {
      const res = db.prepare(`UPDATE ${cfg.table} SET ${cols.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`).run(...cols.map((c) => row[c]), id);
      if (res.changes === 0) return { error: "That item no longer exists." };
    } else {
      db.prepare(`INSERT INTO ${cfg.table} (${cols.join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`).run(...cols.map((c) => row[c]));
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes("UNIQUE")) return { error: "That slug is already used by another item." };
    if (msg.includes("FOREIGN KEY")) return { error: "A linked subject, topic or lesson doesn't exist." };
    return { error: `Couldn't save: ${msg}` };
  }

  updateTag(CONTENT_TAG);
  redirect(`/admin/${key}?saved=1`);
}

export async function deleteEntity(key: string, id: number) {
  await guard();
  const cfg = entityByKey(key);
  if (!cfg) return;
  getDb().prepare(`DELETE FROM ${cfg.table} WHERE id = ?`).run(id);
  updateTag(CONTENT_TAG);
  redirect(`/admin/${key}?deleted=1`);
}

export async function toggleStatus(key: string, id: number) {
  await guard();
  const cfg = entityByKey(key);
  if (!cfg?.hasStatus) return;
  getDb()
    .prepare(`UPDATE ${cfg.table} SET status = CASE status WHEN 'published' THEN 'draft' ELSE 'published' END WHERE id = ?`)
    .run(id);
  updateTag(CONTENT_TAG);
}

/** Moves an item one place up or down by renumbering the sort column (keeps order stable). */
export async function moveEntity(key: string, id: number, dir: -1 | 1) {
  await guard();
  const cfg = entityByKey(key);
  if (!cfg?.sortable) return;
  const db = getDb();
  const ids = (db.prepare(`SELECT id FROM ${cfg.table} ORDER BY ${cfg.orderBy}`).all() as { id: number }[]).map((r) => r.id);
  const i = ids.indexOf(id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= ids.length) return;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  const upd = db.prepare(`UPDATE ${cfg.table} SET sort = ? WHERE id = ?`);
  db.exec("BEGIN");
  try {
    ids.forEach((rid, idx) => upd.run(idx * 10, rid));
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
  updateTag(CONTENT_TAG);
}
