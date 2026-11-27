import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { ConfirmSubmit, EntityForm } from "@/components/admin/entity-form";
import { requireAdmin } from "@/lib/admin/auth";
import { ENTITIES, entityByKey, type RefKind, type Values } from "@/lib/admin/entities";
import { getDb } from "@/lib/db";
import { deleteEntity, moveEntity, saveEntity, toggleStatus } from "../actions";

type Row = Record<string, unknown>;

export function generateStaticParams() {
  return ENTITIES.map((e) => ({ entity: e.key }));
}

function refOptions(): Record<RefKind, { value: string; label: string }[]> {
  const db = getDb();
  const subjects = db.prepare("SELECT id, name FROM subjects ORDER BY sort, id").all() as { id: number; name: string }[];
  const topics = db
    .prepare("SELECT t.id, t.name, s.name AS subject FROM topics t JOIN subjects s ON s.id = t.subject_id ORDER BY s.sort, t.sort, t.id")
    .all() as { id: number; name: string; subject: string }[];
  const lessons = db.prepare("SELECT id, title FROM lessons ORDER BY sort, id").all() as { id: number; title: string }[];
  return {
    subjects: subjects.map((s) => ({ value: String(s.id), label: s.name })),
    topics: topics.map((t) => ({ value: String(t.id), label: `${t.subject} › ${t.name}` })),
    lessons: lessons.map((l) => ({ value: String(l.id), label: l.title })),
  };
}

const NEW_DEFAULTS: Record<string, Values> = {
  lessons: { difficulty: "beginner", minutes: "20", status: "draft", sort: "1000", hi_status: "missing" },
  questions: { difficulty: "beginner", kind: "concept", status: "published", answer: "0", source: "original", hi_status: "missing" },
  videos: { difficulty: "beginner", status: "published", sort: "1000", license: "", language: "en", last_verified: new Date().toISOString().slice(0, 10) },
  resources: { difficulty: "beginner", access: "free", type: "reference", status: "published", sort: "1000", language: "en", last_verified: new Date().toISOString().slice(0, 10) },
  glossary: { sort: "1000" },
  syllabus_versions: { is_current: "0", exam_year: String(new Date().getFullYear()) },
  mock_tests: { kind: "mixed", duration_min: "30", marks_correct: "1", marks_wrong: "0.25", blueprint: '[\n  {"subject": "solid-mechanics", "count": 5}\n]', status: "draft", sort: "1000" },
  announcements: { pinned: "0" },
  topics: { sort: "1000", syllabus_status: "core" },
  subjects: { paper: "I+II", section: "civil", priority: "Medium", sort: "1000" },
  formulas: { sort: "1000" },
};

export default async function EntityPage({ params, searchParams }: PageProps<"/admin/[entity]">) {
  await requireAdmin();
  const { entity } = await params;
  const sp = await searchParams;
  const cfg = entityByKey(entity);
  if (!cfg) notFound();

  const db = getDb();
  const edit = typeof sp.edit === "string" ? sp.edit : undefined;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const refs = refOptions();
  const refLabel = (kind: RefKind, id: unknown) => refs[kind].find((o) => o.value === String(id))?.label ?? "—";

  // Form
  let form = null;
  if (edit) {
    let values: Values = { ...(NEW_DEFAULTS[cfg.key] ?? {}) };
    let id: number | null = null;
    if (edit !== "new") {
      const row = db.prepare(`SELECT * FROM ${cfg.table} WHERE id = ?`).get(Number(edit)) as Row | undefined;
      if (!row) notFound();
      id = Number(row.id);
      values = {};
      for (const f of cfg.fields) {
        const raw = row[f.name];
        if (f.type === "lines") {
          try {
            values[f.name] = (JSON.parse(String(raw ?? "[]")) as string[]).join("\n");
          } catch {
            values[f.name] = "";
          }
        } else if (f.type === "json") {
          try {
            values[f.name] = JSON.stringify(JSON.parse(String(raw ?? "[]")), null, 2);
          } catch {
            values[f.name] = String(raw ?? "");
          }
        } else values[f.name] = raw === null || raw === undefined ? "" : String(raw);
      }
      Object.assign(values, cfg.fromRow?.(row) ?? {});
    }
    form = (
      <EntityForm
        entityKey={cfg.key}
        singular={cfg.singular}
        fields={cfg.fields}
        values={values}
        id={id}
        refOptions={refs}
        action={saveEntity.bind(null, cfg.key)}
      />
    );
  }

  // List
  const where = q ? `WHERE ${cfg.searchable.map((c) => `${c} LIKE ?`).join(" OR ")}` : "";
  const args = q ? cfg.searchable.map(() => `%${q}%`) : [];
  const rows = db.prepare(`SELECT * FROM ${cfg.table} ${where} ORDER BY ${cfg.orderBy} LIMIT 500`).all(...args) as Row[];

  return (
    <AdminShell active={cfg.key}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{cfg.label}</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{cfg.description}</p>
        </div>
        {!edit && (
          <Link href={`/admin/${cfg.key}?edit=new`} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">
            + New {cfg.singular}
          </Link>
        )}
      </div>

      {sp.saved && <p role="status" className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">Saved. The change is live on the site.</p>}
      {sp.deleted && <p role="status" className="mt-4 rounded-lg bg-slate-100 p-3 text-sm text-slate-700">Deleted.</p>}

      {form && <div className="mt-5">{form}</div>}

      {!edit && (
        <>
          <form className="mt-5 flex gap-2" role="search">
            <label htmlFor="admin-q" className="sr-only">Search {cfg.label}</label>
            <input id="admin-q" name="q" defaultValue={q} placeholder={`Search ${cfg.label.toLowerCase()}…`} className="w-full max-w-sm rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
            <button type="submit" className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium">Search</button>
          </form>
          <p className="mt-3 text-sm text-slate-500">{rows.length} item{rows.length === 1 ? "" : "s"}{rows.length === 500 ? " (first 500)" : ""}</p>
          <div className="mt-2 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  {cfg.list.map((c) => <th key={c.name} className="px-3 py-2 font-medium">{c.label}</th>)}
                  <th className="px-3 py-2"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const id = Number(r.id);
                  return (
                    <tr key={id} className="border-t border-slate-100 align-top">
                      {cfg.list.map((c, i) => {
                        const raw = c.ref ? refLabel(c.ref, r[c.name]) : String(r[c.name] ?? "");
                        const text = raw.length > 90 ? raw.slice(0, 90) + "…" : raw;
                        return (
                          <td key={c.name} className="px-3 py-2">
                            {i === 0 ? (
                              <Link href={`/admin/${cfg.key}?edit=${id}`} className="font-medium text-slate-900 hover:underline">{text || `#${id}`}</Link>
                            ) : c.name === "status" ? (
                              <span className={`rounded-full px-2 py-0.5 text-xs ${raw === "published" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>{raw}</span>
                            ) : (
                              <span className="text-slate-600">{text}</span>
                            )}
                          </td>
                        );
                      })}
                      <td className="whitespace-nowrap px-3 py-2 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {cfg.sortable && !q && (
                            <>
                              <form action={moveEntity.bind(null, cfg.key, id, -1)}>
                                <button type="submit" className="rounded px-1.5 py-0.5 text-slate-500 hover:bg-slate-100" aria-label="Move up">↑</button>
                              </form>
                              <form action={moveEntity.bind(null, cfg.key, id, 1)}>
                                <button type="submit" className="rounded px-1.5 py-0.5 text-slate-500 hover:bg-slate-100" aria-label="Move down">↓</button>
                              </form>
                            </>
                          )}
                          {cfg.hasStatus && (
                            <form action={toggleStatus.bind(null, cfg.key, id)}>
                              <button type="submit" className="rounded px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100">
                                {r.status === "published" ? "Unpublish" : "Publish"}
                              </button>
                            </form>
                          )}
                          <Link href={`/admin/${cfg.key}?edit=${id}`} className="rounded px-2 py-0.5 text-xs text-brand-700 hover:bg-brand-50">Edit</Link>
                          <form action={deleteEntity.bind(null, cfg.key, id)}>
                            <ConfirmSubmit
                              message={`Delete this ${cfg.singular}?${["subjects", "topics"].includes(cfg.key) ? " Everything inside it (topics, lessons, questions) will be deleted too." : ""}`}
                              className="rounded px-2 py-0.5 text-xs text-rose-700 hover:bg-rose-50"
                            >
                              Delete
                            </ConfirmSubmit>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </AdminShell>
  );
}
