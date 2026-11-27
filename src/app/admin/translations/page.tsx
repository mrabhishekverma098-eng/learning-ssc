import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/admin/auth";
import { getDb } from "@/lib/db";

type Row = Record<string, string | number | null>;

function StatusCard({ title, s, href }: { title: string; s: { missing: number; draft: number; reviewed: number }; href: string }) {
  const total = s.missing + s.draft + s.reviewed;
  return (
    <Link href={href} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-brand-300">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-sm"><span className="font-semibold text-rose-700">{s.missing}</span> missing · <span className="font-semibold text-amber-700">{s.draft}</span> draft · <span className="font-semibold text-emerald-700">{s.reviewed}</span> reviewed</p>
      <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-slate-100">
        <span className="bg-emerald-500" style={{ width: `${(s.reviewed / Math.max(1, total)) * 100}%` }} />
        <span className="bg-amber-400" style={{ width: `${(s.draft / Math.max(1, total)) * 100}%` }} />
      </div>
    </Link>
  );
}

// Translation status: what still needs Hindi, what's awaiting expert review, and short-text gaps.
export default async function TranslationsPage() {
  await requireAdmin();
  const db = getDb();
  const status = (table: string) =>
    db.prepare(`SELECT hi_status AS s, COUNT(*) AS n FROM ${table} GROUP BY hi_status`).all() as { s: string; n: number }[];
  const byStatus = (table: string) => {
    const m = Object.fromEntries(status(table).map((r) => [r.s, r.n]));
    return { missing: m.missing ?? 0, draft: m.draft ?? 0, reviewed: m.reviewed ?? 0 };
  };
  const lessons = byStatus("lessons");
  const questions = byStatus("questions");
  const shortGaps = [
    ["Subjects", db.prepare("SELECT COUNT(*) AS n FROM subjects WHERE name_hi = ''").get() as { n: number }, "/admin/subjects"],
    ["Topics", db.prepare("SELECT COUNT(*) AS n FROM topics WHERE name_hi = '' OR overview_hi = ''").get() as { n: number }, "/admin/topics"],
    ["Formulas", db.prepare("SELECT COUNT(*) AS n FROM formulas WHERE name_hi = ''").get() as { n: number }, "/admin/formulas"],
    ["Videos", db.prepare("SELECT COUNT(*) AS n FROM videos WHERE title_hi = ''").get() as { n: number }, "/admin/videos"],
    ["Resources", db.prepare("SELECT COUNT(*) AS n FROM resources WHERE title_hi = ''").get() as { n: number }, "/admin/resources"],
    ["Mock tests", db.prepare("SELECT COUNT(*) AS n FROM mock_tests WHERE title_hi = ''").get() as { n: number }, "/admin/mock_tests"],
    ["Announcements", db.prepare("SELECT COUNT(*) AS n FROM announcements WHERE title_hi = ''").get() as { n: number }, "/admin/announcements"],
  ] as const;
  const missingLessons = db.prepare("SELECT l.id, l.title, t.name AS topic FROM lessons l JOIN topics t ON t.id = l.topic_id WHERE l.hi_status = 'missing' ORDER BY l.sort LIMIT 100").all() as Row[];
  const draftLessons = db.prepare("SELECT l.id, l.title, t.name AS topic FROM lessons l JOIN topics t ON t.id = l.topic_id WHERE l.hi_status = 'draft' ORDER BY l.sort LIMIT 100").all() as Row[];
  const missingQs = db.prepare("SELECT q.id, q.stem, t.name AS topic FROM questions q JOIN topics t ON t.id = q.topic_id WHERE q.hi_status = 'missing' ORDER BY q.id LIMIT 60").all() as Row[];

  return (
    <AdminShell active="translations">
      <h1 className="text-2xl font-bold">Translations</h1>
      <p className="mt-1 max-w-2xl text-sm text-slate-600">
        Hindi workflow: <strong>missing</strong> (English shown to Hindi readers) → <strong>draft</strong> (Hindi shown with an &ldquo;under review&rdquo; notice) → <strong>reviewed</strong> (a subject expert has checked terminology and numbers). Never mark machine translation as reviewed.
      </p>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <StatusCard title="Lessons" s={lessons} href="/admin/lessons" />
        <StatusCard title="Questions" s={questions} href="/admin/questions" />
      </div>
      <h2 className="mt-8 text-lg font-semibold">Short-text gaps</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
        {shortGaps.map(([label, r, href]) => (
          <Link key={label} href={href} className="rounded-xl border border-slate-200 bg-white p-3 hover:border-brand-300">
            <p className="text-xs text-slate-500">{label} without Hindi</p>
            <p className={`text-xl font-bold tabular-nums ${r.n ? "text-rose-700" : "text-emerald-700"}`}>{r.n}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Lessons awaiting Hindi ({missingLessons.length})</h2>
          <ul className="mt-2 space-y-1 text-sm">{missingLessons.map((l) => <li key={String(l.id)}><Link className="text-brand-700 hover:underline" href={`/admin/lessons?edit=${l.id}`}>{l.title}</Link> <span className="text-slate-400">· {l.topic}</span></li>)}</ul>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Hindi drafts awaiting expert review ({draftLessons.length})</h2>
          <ul className="mt-2 space-y-1 text-sm">{draftLessons.map((l) => <li key={String(l.id)}><Link className="text-brand-700 hover:underline" href={`/admin/lessons?edit=${l.id}`}>{l.title}</Link> <span className="text-slate-400">· {l.topic}</span></li>)}</ul>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="font-semibold">Questions awaiting Hindi (first 60)</h2>
          <ul className="mt-2 space-y-1 text-sm">{missingQs.map((q) => <li key={String(q.id)}><Link className="text-brand-700 hover:underline" href={`/admin/questions?edit=${q.id}`}>#{q.id}</Link> {String(q.stem).slice(0, 110)} <span className="text-slate-400">· {q.topic}</span></li>)}</ul>
        </section>
      </div>
    </AdminShell>
  );
}
