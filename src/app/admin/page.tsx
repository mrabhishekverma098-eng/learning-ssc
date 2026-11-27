import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/admin/auth";
import { ENTITIES } from "@/lib/admin/entities";
import { getDb } from "@/lib/db";
import { mockTests } from "@/lib/seed/catalog";

type Row = Record<string, number | string | null>;

export default async function AdminDashboard() {
  await requireAdmin();
  const db = getDb();
  const count = (t: string, where = "") => (db.prepare(`SELECT COUNT(*) AS n FROM ${t} ${where}`).get() as { n: number }).n;

  // Coverage: per subject, compare the question bank with the Paper II blueprint target.
  const target = new Map((mockTests.find((m) => m.slug === "paper-2-full-mock-1")?.blueprint ?? []).map((b) => [b.subject, b.count]));
  const coverage = db
    .prepare(
      `SELECT s.slug, s.name,
        (SELECT COUNT(*) FROM topics t WHERE t.subject_id = s.id) AS topics,
        (SELECT COUNT(DISTINCT l.topic_id) FROM lessons l JOIN topics t ON t.id = l.topic_id WHERE t.subject_id = s.id AND l.status = 'published') AS topics_with_lessons,
        (SELECT COUNT(*) FROM questions q JOIN topics t ON t.id = q.topic_id WHERE t.subject_id = s.id AND q.status = 'published') AS questions,
        (SELECT COUNT(*) FROM formulas f JOIN topics t ON t.id = f.topic_id WHERE t.subject_id = s.id) AS formulas,
        (SELECT COUNT(*) FROM videos v WHERE v.subject_id = s.id AND v.status = 'published') AS videos
       FROM subjects s ORDER BY s.sort, s.id`,
    )
    .all() as Row[];

  const drafts = db
    .prepare(`SELECT 'lessons' AS entity, id, title FROM lessons WHERE status = 'draft' UNION ALL SELECT 'videos', id, title FROM videos WHERE status = 'draft' LIMIT 10`)
    .all() as Row[];

  const stats = [
    { label: "Subjects", n: count("subjects"), href: "/admin/subjects" },
    { label: "Topics", n: count("topics"), href: "/admin/topics" },
    { label: "Lessons", n: count("lessons"), href: "/admin/lessons" },
    { label: "Questions", n: count("questions"), href: "/admin/questions" },
    { label: "Formulas", n: count("formulas"), href: "/admin/formulas" },
    { label: "Videos", n: count("videos"), href: "/admin/videos" },
    { label: "Resources", n: count("resources"), href: "/admin/resources" },
    { label: "Mock tests", n: count("mock_tests"), href: "/admin/mock_tests" },
  ];

  return (
    <AdminShell active="dashboard">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">Content health at a glance. Changes you save are live immediately.</p>

      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-brand-300">
            <div className="text-sm text-slate-500">{s.label}</div>
            <div className="mt-1 text-2xl font-bold tabular-nums">{s.n}</div>
          </Link>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Quick actions</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ENTITIES.filter((e) => ["lessons", "questions", "videos", "resources", "mock_tests", "announcements"].includes(e.key)).map((e) => (
            <Link key={e.key} href={`/admin/${e.key}?edit=new`} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-50">
              + New {e.singular}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Coverage by subject</h2>
        <p className="mt-1 text-sm text-slate-600">
          &quot;Bank vs Paper II&quot; compares published questions with the number the full Paper II mock draws for that subject. Below 3× means repeats will be common.
        </p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>
                <th className="px-3 py-2 font-medium">Subject</th>
                <th className="px-3 py-2 font-medium">Topics with lessons</th>
                <th className="px-3 py-2 font-medium">Questions</th>
                <th className="px-3 py-2 font-medium">Bank vs Paper II</th>
                <th className="px-3 py-2 font-medium">Formulas</th>
                <th className="px-3 py-2 font-medium">Videos</th>
              </tr>
            </thead>
            <tbody>
              {coverage.map((r) => {
                const t = target.get(String(r.slug));
                const ratio = t ? Number(r.questions) / t : null;
                return (
                  <tr key={String(r.slug)} className="border-t border-slate-100">
                    <td className="px-3 py-2 font-medium">{r.name}</td>
                    <td className="px-3 py-2 tabular-nums">{r.topics_with_lessons}/{r.topics}</td>
                    <td className="px-3 py-2 tabular-nums">{r.questions}</td>
                    <td className={`px-3 py-2 tabular-nums ${ratio === null ? "text-slate-400" : ratio < 1 ? "text-rose-700" : ratio < 3 ? "text-amber-700" : "text-emerald-700"}`}>
                      {ratio === null ? "n/a" : `${ratio.toFixed(1)}×`}
                    </td>
                    <td className="px-3 py-2 tabular-nums">{r.formulas}</td>
                    <td className="px-3 py-2 tabular-nums">{r.videos}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Drafts awaiting review</h2>
          {drafts.length ? (
            <ul className="mt-2 space-y-1 text-sm">
              {drafts.map((d) => (
                <li key={`${d.entity}-${d.id}`}><Link href={`/admin/${d.entity}?edit=${d.id}`} className="text-brand-700 hover:underline">{d.title}</Link> <span className="text-slate-400">({d.entity})</span></li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-600">No drafts.</p>
          )}
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Users, student progress & result analytics</h2>
          <p className="mt-2 text-sm text-slate-600">
            In this MVP, learner progress and test attempts are stored in each student&apos;s browser, so there&apos;s nothing to report here yet. Phase 2 adds accounts, the progress and test_attempts tables, and cohort analytics (see <code>docs/02-architecture.md</code>).
          </p>
        </div>
      </section>
    </AdminShell>
  );
}
