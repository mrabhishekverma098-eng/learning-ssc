import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/practice-widgets";
import { PageHeader, PriorityBadge, SyllabusBadge } from "@/components/ui";
import { fmt, lp } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { getDict } from "@/i18n/server";
import { getContent, topicsOf, type ContentSnapshot } from "@/lib/content";
import type { Lang, Subject } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.syllabus.title };
}

function SubjectTree({ c, subject, t, lang }: { c: ContentSnapshot; subject: Subject; t: Dict; lang: Lang }) {
  const topics = topicsOf(c, subject.id);
  const core = topics.filter((x) => x.syllabus_status === "core");
  const supp = topics.filter((x) => x.syllabus_status === "supplementary");
  const renderTopic = (tp: (typeof topics)[number], i: number) => (
    <li key={tp.id}>
      <div className="flex flex-wrap items-center gap-2">
        <Link href={lp(lang, `/subjects/${subject.slug}/${tp.slug}`)} className="font-medium text-slate-800 hover:underline">{i + 1}. {tp.name}</Link>
        <SyllabusBadge status={tp.syllabus_status} />
      </div>
      <p className="text-sm text-slate-500">{tp.subtopics.join(" · ")}</p>
      {tp.official_ref && <p className="mt-0.5 text-xs text-slate-400"><span className="font-medium">{t.syllabus.officialRef}:</span> {tp.official_ref}</p>}
    </li>
  );
  return (
    <details className="group rounded-xl border border-slate-200 bg-white p-4 open:shadow-sm" open={subject.section !== "civil"}>
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2">
        <span className="inline-block text-slate-400 transition group-open:rotate-90" aria-hidden>›</span>
        <span className="font-semibold text-slate-900">{subject.name}</span>
        <PriorityBadge priority={subject.priority} />
        <span className="text-xs text-slate-500">{core.length} {t.common.topics} · {core.reduce((n, x) => n + x.subtopics.length, 0)} {t.syllabus.subtopics}</span>
        <Link href={lp(lang, `/subjects/${subject.slug}`)} className="ml-auto text-sm text-brand-700 hover:underline">{t.syllabus.openCourse}</Link>
      </summary>
      <ol className="mt-3 space-y-3 pl-5">{core.map(renderTopic)}</ol>
      {supp.length > 0 && (
        <div className="mt-4 rounded-lg bg-violet-50/50 p-3">
          <p className="text-xs font-semibold text-violet-800">{t.subject.supplementaryTopics}</p>
          <ol className="mt-2 space-y-2 pl-5">{supp.map(renderTopic)}</ol>
        </div>
      )}
    </details>
  );
}

export default async function SyllabusPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const current = c.syllabusVersions.find((v) => v.is_current);
  const changes = current ? c.syllabusChanges.filter((ch) => ch.version_id === current.id) : [];
  const coreN = c.topics.filter((x) => x.syllabus_status === "core").length;
  const suppN = c.topics.length - coreN;
  const topicName = (slug: string) => c.topics.find((x) => x.slug === slug)?.name ?? slug;

  return (
    <div>
      <PageHeader eyebrow={t.syllabus.eyebrow} title={t.syllabus.title} actions={<PrintButton label={t.common.printSyllabus} />}>
        {fmt(t.syllabus.intro, { core: coreN, supp: suppN, subjects: c.subjects.length })}
      </PageHeader>

      {current && (
        <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm">
          <p className="font-semibold text-emerald-900">✓ {t.syllabus.verified}: {current.title}</p>
          <p className="mt-1 text-emerald-950">{current.notes}</p>
          <a href={current.source_url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-brand-700 underline">{t.syllabus.source} ↗</a>
          <details className="mt-3">
            <summary className="cursor-pointer font-medium text-emerald-900">{t.syllabus.changes} ({changes.length})</summary>
            <ul className="mt-2 space-y-1">
              {changes.map((ch) => (
                <li key={ch.id} className="text-emerald-950">
                  <span className="mr-2 rounded bg-white px-1.5 py-0.5 text-xs font-medium uppercase text-emerald-800">{ch.change_type}</span>
                  {ch.topic_slug !== "*" && <strong>{topicName(ch.topic_slug)}: </strong>}
                  {ch.detail}
                </li>
              ))}
            </ul>
          </details>
          <details className="mt-2">
            <summary className="cursor-pointer font-medium text-emerald-900">{t.syllabus.history}</summary>
            <ul className="mt-2 space-y-1">
              {c.syllabusVersions.map((v) => (
                <li key={v.id}>{v.notice_date} · {v.title} {v.is_current ? <span className="ml-1 rounded bg-emerald-600 px-1.5 text-xs text-white">{t.syllabus.current}</span> : null}</li>
              ))}
            </ul>
          </details>
        </div>
      )}

      <h2 className="mb-3 mt-8 text-lg font-semibold">{t.syllabus.partA}</h2>
      <div className="space-y-3">{c.subjects.filter((s) => s.section === "reasoning").map((s) => <SubjectTree key={s.id} c={c} subject={s} t={t} lang={lang} />)}</div>
      <h2 className="mb-3 mt-8 text-lg font-semibold">{t.syllabus.partB}</h2>
      <div className="space-y-3">{c.subjects.filter((s) => s.section === "awareness").map((s) => <SubjectTree key={s.id} c={c} subject={s} t={t} lang={lang} />)}</div>
      <h2 className="mb-1 mt-8 text-lg font-semibold">{t.syllabus.partC}</h2>
      <p className="mb-3 text-sm text-slate-600">{t.syllabus.civilNote}</p>
      <div className="space-y-3">{c.subjects.filter((s) => s.section === "civil").map((s) => <SubjectTree key={s.id} c={c} subject={s} t={t} lang={lang} />)}</div>
    </div>
  );
}
