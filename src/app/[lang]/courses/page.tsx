import type { Metadata } from "next";
import Link from "next/link";
import { LessonSetProgress } from "@/components/progress-widgets";
import { PageHeader, PriorityBadge } from "@/components/ui";
import { lp } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { getDict } from "@/i18n/server";
import { getContent, lessonsOfSubject, subjectStats, type ContentSnapshot } from "@/lib/content";
import type { Lang, Subject } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.courses.title };
}

function CourseCard({ c, s, t, lang }: { c: ContentSnapshot; s: Subject; t: Dict; lang: Lang }) {
  const st = subjectStats(c, s.id);
  const slugs = lessonsOfSubject(c, s.id).map((l) => l.slug);
  return (
    <li className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-300">
      <div className="flex items-center justify-between gap-2">
        <PriorityBadge priority={s.priority} />
        <span className="text-xs text-slate-500">{s.paper === "I" ? t.common.paperI : t.common.paperBoth}</span>
      </div>
      <Link href={lp(lang, `/subjects/${s.slug}`)} className="mt-2 text-lg font-semibold text-slate-900 hover:underline">{s.name}</Link>
      {s.altName && <p className="text-xs text-slate-400" lang={lang === "hi" ? "en" : "hi"}>{s.altName}</p>}
      <p className="mt-1 flex-1 text-sm text-slate-600">{s.description}</p>
      <p className="mt-3 text-xs text-slate-500">
        {st.coreTopics} {t.common.topics} · {st.lessons} {t.common.lessons} · {st.formulas} {t.common.formulas} · {st.questions} {t.common.questions} · {st.videos} {t.common.videos}
      </p>
      <div className="mt-3"><LessonSetProgress slugs={slugs} /></div>
    </li>
  );
}

export default async function CoursesPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  return (
    <div>
      <PageHeader eyebrow={t.courses.eyebrow} title={t.courses.title}>{t.courses.intro}</PageHeader>
      <h2 className="mb-3 text-lg font-semibold">{t.courses.paper1}</h2>
      <ul className="grid gap-4 md:grid-cols-2">{c.subjects.filter((s) => s.section !== "civil").map((s) => <CourseCard key={s.id} c={c} s={s} t={t} lang={lang} />)}</ul>
      <h2 className="mb-3 mt-10 text-lg font-semibold">{t.courses.civil}</h2>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{c.subjects.filter((s) => s.section === "civil").map((s) => <CourseCard key={s.id} c={c} s={s} t={t} lang={lang} />)}</ul>
    </div>
  );
}
