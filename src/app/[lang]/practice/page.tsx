import type { Metadata } from "next";
import Link from "next/link";
import { Badge, PageHeader, Section } from "@/components/ui";
import { fmt, lp } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { getDict } from "@/i18n/server";
import { getContent, listTests, type TestSummary } from "@/lib/content";
import type { Lang } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.practice.title };
}

function TestCard({ x, t, lang }: { x: TestSummary; t: Dict; lang: Lang }) {
  const partial = x.questionCount < x.plannedCount;
  return (
    <li className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        {x.kind === "full-paper-1" && <Badge tone="brand">{t.practice.fullP1}</Badge>}
        {x.kind === "full-paper-2" && <Badge tone="brand">{t.practice.fullP2}</Badge>}
        {x.kind === "mixed" && <Badge>{t.practice.mixed}</Badge>}
        <Badge tone="emerald">+{x.marksCorrect}</Badge>
        <Badge tone="rose">−{x.marksWrong}</Badge>
      </div>
      <p className="mt-2 font-semibold text-slate-900">{x.title}</p>
      <p className="mt-1 flex-1 text-sm text-slate-600">{x.description}</p>
      <p className="mt-3 text-xs text-slate-500">
        {x.questionCount} {t.common.questions}{partial && ` ${fmt(t.practice.of, { n: x.plannedCount })}`} · {x.durationMin} {t.common.min}
      </p>
      <Link href={lp(lang, `/test/${x.id}`)} className="mt-3 inline-flex justify-center rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">{t.common.startTest}</Link>
    </li>
  );
}

export default async function PracticePage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const { mocks, subjects, topics } = listTests(c);
  const full = mocks.filter((m) => m.kind.startsWith("full"));
  const mixed = mocks.filter((m) => !m.kind.startsWith("full"));

  return (
    <div>
      <PageHeader eyebrow={t.practice.eyebrow} title={t.practice.title}>{t.practice.intro}</PageHeader>
      <Section title={t.practice.mini}>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{mixed.map((x) => <TestCard key={x.id} x={x} t={t} lang={lang} />)}</ul>
      </Section>
      <Section title={t.practice.full}>
        <p className="mb-3 text-sm text-slate-600">{t.practice.fullNote}</p>
        <ul className="grid gap-4 md:grid-cols-2">{full.map((x) => <TestCard key={x.id} x={x} t={t} lang={lang} />)}</ul>
      </Section>
      <Section title={t.practice.subjectTests}>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((x) => {
            const s = c.subjects.find((y) => y.slug === x.subjectSlug)!;
            return (
              <li key={x.id}>
                <Link href={lp(lang, `/test/${x.id}`)} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm hover:border-brand-300">
                  <span className="font-medium text-slate-800">{s.name}</span>
                  <span className="shrink-0 text-xs text-slate-500">{x.questionCount} {t.common.qs}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section title={t.practice.topicQuizzes}>
        <div className="space-y-2">
          {c.subjects.map((s) => {
            const items = topics.filter((x) => x.subjectSlug === s.slug);
            if (!items.length) return null;
            return (
              <details key={s.id} className="group rounded-xl border border-slate-200 bg-white p-4">
                <summary className="flex cursor-pointer list-none items-center gap-2 font-medium text-slate-900">
                  <span className="inline-block text-slate-400 transition group-open:rotate-90" aria-hidden>›</span>
                  {s.name}
                  <span className="ml-auto text-xs text-slate-500">{fmt(t.practice.quizzes, { n: items.length })}</span>
                </summary>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {items.map((x) => {
                    const tp = c.topics.find((y) => `topic-${y.slug}` === x.id)!;
                    return (
                      <li key={x.id}>
                        <Link href={lp(lang, `/test/${x.id}`)} className="flex justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm hover:bg-brand-50">
                          <span>{tp.name}</span>
                          <span className="text-xs text-slate-500">{x.questionCount} {t.common.qs}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
