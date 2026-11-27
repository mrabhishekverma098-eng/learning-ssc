import type { Metadata } from "next";
import Link from "next/link";
import { Badge, ButtonLink, PageHeader, PriorityBadge, Section } from "@/components/ui";
import { examContent } from "@/i18n/exam-content";
import { lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.exam.title };
}

export default async function ExamPage() {
  const { lang, t } = await getDict();
  const p = (path: string) => lp(lang, path);
  const x = examContent(lang);
  const c = await getContent(lang);
  const civil = c.subjects.filter((s) => s.section === "civil");
  const td = "px-4 py-2";

  return (
    <div>
      <PageHeader eyebrow={t.exam.eyebrow} title={t.exam.title}>
        {x.intro} <a href="https://ssc.gov.in" target="_blank" rel="noreferrer" className="text-brand-700 underline">ssc.gov.in</a>.
      </PageHeader>

      <Section id="dates" title={x.datesTitle}>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {x.dates.map(([k, v]) => (
            <div key={k} className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="text-xs text-slate-500">{k}</dt>
              <dd className="mt-1 font-semibold text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="pattern" title={x.pattern}>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>{x.th.map((h) => <th key={h} className={`${td} font-medium`}>{h}</th>)}</tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-100">
                <td className={`${td} font-semibold`} rowSpan={3}>{x.rows.p1}</td>
                <td className={td}>{x.rows.a}</td><td className={`${td} tabular-nums`}>50</td><td className={`${td} tabular-nums`}>50</td>
                <td className={td} rowSpan={3}>{x.rows.hours}</td><td className={td} rowSpan={3}>{x.rows.neg1}</td>
              </tr>
              <tr className="border-t border-slate-100"><td className={td}>{x.rows.b}</td><td className={`${td} tabular-nums`}>50</td><td className={`${td} tabular-nums`}>50</td></tr>
              <tr className="border-t border-slate-100"><td className={td}>{x.rows.c}</td><td className={`${td} tabular-nums`}>100</td><td className={`${td} tabular-nums`}>100</td></tr>
              <tr className="border-t border-slate-200 bg-brand-50/40">
                <td className={`${td} font-semibold`}>{x.rows.p2}</td><td className={td}>{x.rows.c2}</td><td className={`${td} tabular-nums`}>100</td><td className={`${td} tabular-nums`}>300</td><td className={td}>{x.rows.hours}</td><td className={td}>{x.rows.neg2}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">{x.scribe}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-semibold">{x.p1Title}</h3><p className="mt-2 text-sm text-slate-600">{x.p1Text}</p></div>
          <div className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-semibold">{x.p2Title}</h3><p className="mt-2 text-sm text-slate-600">{x.p2Text}</p></div>
        </div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-5">
          <h3 className="font-semibold text-amber-900">{x.factsTitle}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-950">{x.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </Section>

      <Section id="marking" title={x.marking}>
        <div className="grid gap-3 sm:grid-cols-3">
          {x.markTiles.map(([k, v]) => <div key={k} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-sm text-slate-500">{k}</p><p className="mt-1 text-xl font-bold">{v}</p></div>)}
        </div>
      </Section>

      <Section id="syllabus" title={x.syllabus} action={<Link href={p("/syllabus")} className="text-sm font-medium text-brand-700 hover:underline">{x.fullSyllabus}</Link>}>
        <p className="mb-3 text-sm text-slate-600">{x.syllabusNote}</p>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {civil.map((s) => (
            <li key={s.id}>
              <Link href={p(`/subjects/${s.slug}`)} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:border-brand-300">
                <span className="font-medium text-slate-800">{s.name}</span>
                <PriorityBadge priority={s.priority} />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="roadmap" title={x.roadmap}>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {x.roadmapItems.map(([weeks, focus, items], i) => (
            <li key={weeks} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white">{i + 1}</span>
                <span className="text-sm font-medium text-slate-500">{weeks}</span>
              </div>
              <p className="mt-2 font-semibold text-slate-900">{focus}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">{items.map((it) => <li key={it}>{it}</li>)}</ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="strategy" title={x.strategy}>
        <div className="grid gap-4 md:grid-cols-3">
          {x.strategyItems.map(([title, d]) => <div key={title} className="rounded-xl border border-slate-200 bg-white p-5"><p className="font-semibold text-slate-900">{title}</p><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}
        </div>
      </Section>

      <Section id="pyq" title={x.pyq}>
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
          <p>{x.pyqText}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">{x.pyqItems.map((i) => <li key={i}>{i}</li>)}</ul>
          <div className="mt-4 flex items-center gap-3"><ButtonLink href={p("/practice")}>{x.goPractice}</ButtonLink><Badge tone="accent">{lang === "hi" ? "परीक्षा-पैटर्न" : "Exam-pattern"}</Badge></div>
        </div>
      </Section>

      <Section id="faq" title={x.faq}>
        <div className="space-y-2">
          {x.faqItems.map(([q, a]) => (
            <details key={q} className="group rounded-xl border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer list-none font-medium text-slate-900"><span className="mr-2 inline-block transition group-open:rotate-90">›</span>{q}</summary>
              <p className="mt-2 pl-5 text-sm text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </Section>
    </div>
  );
}
