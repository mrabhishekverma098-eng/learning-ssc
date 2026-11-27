import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Checklist, LessonActions, LessonNotes } from "@/components/lesson-actions";
import { Formula, Markdown } from "@/components/markdown";
import { PrintButton } from "@/components/practice-widgets";
import { Breadcrumbs, ButtonLink, DifficultyBadge, LangStatusNote, SyllabusBadge } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { fmt, lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";
import { formulasOfTopic, getContent, lessonContext, lessonsOfSubject, published, questionsOfTopic, videosFor } from "@/lib/content";
import { youtubeSearchUrl } from "@/lib/youtube";

export async function generateStaticParams() {
  const lessons = published((await getContent("en")).lessons);
  return lessons.length ? lessons.map((l) => ({ lesson: l.slug })) : [{ lesson: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/lessons/[lesson]">): Promise<Metadata> {
  const { lang } = await getDict();
  const ctx = lessonContext(await getContent(lang), (await params).lesson);
  return ctx ? { title: ctx.lesson.title, description: ctx.lesson.summary } : { title: "Lesson" };
}

function Block({ id, title, children, tone }: { id: string; title: string; children: ReactNode; tone?: "amber" | "rose" | "emerald" }) {
  const toneCls = tone === "amber" ? "border-amber-200 bg-amber-50/40" : tone === "rose" ? "border-rose-200 bg-rose-50/40" : tone === "emerald" ? "border-emerald-200 bg-emerald-50/40" : "border-slate-200 bg-white";
  return (
    <section id={id} className={`scroll-mt-20 rounded-xl border p-5 sm:p-6 ${toneCls}`}>
      <h2 className="mb-3 text-lg font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export default function LessonPage({ params }: PageProps<"/[lang]/lessons/[lesson]">) {
  return (
    <Suspense fallback={<p className="py-10 text-slate-500">…</p>}>
      <LessonPageContent params={params} />
    </Suspense>
  );
}

async function LessonPageContent({ params }: Pick<PageProps<"/[lang]/lessons/[lesson]">, "params">) {
  const { lesson: slug } = await params;
  const { lang, t } = await getDict();
  const p = (path: string) => lp(lang, path);
  const c = await getContent(lang);
  const ctx = lessonContext(c, slug);
  if (!ctx) notFound();
  const { lesson, topic, subject, prev, next } = ctx;

  const formulas = formulasOfTopic(c, topic.id);
  const { videos, fallback } = videosFor(c, { subjectId: subject.id, topicId: topic.id, lessonId: lesson.id });
  const nQuestions = questionsOfTopic(c, topic.id).length;
  const related = lessonsOfSubject(c, subject.id).filter((l) => l.id !== lesson.id).slice(0, 5);
  const md = (s: string) => <Markdown lang={lesson.ls === "fallback" ? "en" : lang}>{s}</Markdown>;
  const has = (s: string | string[]) => (Array.isArray(s) ? s.length > 0 : s.trim().length > 0);

  const toc: [string, string, boolean][] = [
    ["intro", t.lesson.intro, has(lesson.intro) || has(lesson.objectives)],
    ["short-notes", t.lesson.shortNotes, has(lesson.short_notes)],
    ["notes", t.lesson.notes, true],
    ["formulas", fmt(t.lesson.formulaSheet, { t: topic.name }), formulas.length > 0],
    ["examples", t.lesson.examples, has(lesson.examples)],
    ["applications", t.lesson.applications, has(lesson.applications)],
    ["mistakes", t.lesson.mistakes, has(lesson.mistakes)],
    ["tips", t.lesson.tips, has(lesson.tips)],
    ["recap", t.lesson.recap, has(lesson.recap)],
    ["videos", t.lesson.videos, true],
    ["practice", t.lesson.practice, true],
    ["checklist", t.lesson.checklist, has(lesson.checklist)],
    ["my-notes-section", t.lesson.myNotes, true],
  ];

  return (
    <div>
      <Breadcrumbs items={[{ href: p("/courses"), label: t.nav.courses }, { href: p(`/subjects/${subject.slug}`), label: subject.name }, { href: p(`/subjects/${subject.slug}/${topic.slug}`), label: topic.name }, { label: t.lesson.lesson }]} />
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <DifficultyBadge level={lesson.difficulty} />
          <SyllabusBadge status={topic.syllabus_status} />
          <span>{fmt(t.common.minRead, { n: lesson.minutes })}</span>
          <span>·</span>
          <span>{fmt(t.common.updated, { d: lesson.updated_at.slice(0, 10) })}</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{lesson.title}</h1>
        <p className="mt-2 max-w-3xl text-slate-600">{lesson.summary}</p>
        <div className="mt-3"><LangStatusNote ls={lesson.ls} /></div>
        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <LessonActions slug={lesson.slug} title={lesson.title} />
          <PrintButton />
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_220px]">
        <div className="min-w-0 space-y-6">
          {(has(lesson.intro) || has(lesson.objectives) || has(lesson.prerequisites)) && (
            <Block id="intro" title={t.lesson.intro}>
              {has(lesson.intro) && md(lesson.intro)}
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {has(lesson.objectives) && (
                  <div className="rounded-lg bg-brand-50 p-4">
                    <p className="text-sm font-semibold text-brand-900">{t.lesson.objectives}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
                  </div>
                )}
                {has(lesson.prerequisites) && (
                  <div className="rounded-lg bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-800">{t.lesson.prerequisites}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{lesson.prerequisites.map((o) => <li key={o}>{o}</li>)}</ul>
                  </div>
                )}
              </div>
            </Block>
          )}
          {has(lesson.short_notes) && <Block id="short-notes" title={t.lesson.shortNotes} tone="emerald">{md(lesson.short_notes)}</Block>}
          <Block id="notes" title={t.lesson.notes}>{md(lesson.body)}</Block>
          {formulas.length > 0 && (
            <Block id="formulas" title={fmt(t.lesson.formulaSheet, { t: topic.name })}>
              <dl className="grid gap-3 sm:grid-cols-2">
                {formulas.map((f) => (
                  <div key={f.id} className="rounded-lg bg-slate-50 p-3">
                    <dt className="text-sm font-medium text-slate-700">{f.name}</dt>
                    <dd><Formula latex={f.latex} />{f.note && <p className="text-xs text-slate-500">{f.note}</p>}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}
          {has(lesson.examples) && <Block id="examples" title={t.lesson.examples}>{md(lesson.examples)}</Block>}
          {has(lesson.applications) && <Block id="applications" title={t.lesson.applications}>{md(lesson.applications)}</Block>}
          {has(lesson.mistakes) && <Block id="mistakes" title={t.lesson.mistakes} tone="rose">{md(lesson.mistakes)}</Block>}
          {has(lesson.tips) && <Block id="tips" title={t.lesson.tips} tone="amber">{md(lesson.tips)}</Block>}
          {has(lesson.recap) && <Block id="recap" title={t.lesson.recap}>{md(lesson.recap)}</Block>}
          <Block id="videos" title={fallback ? t.lesson.relatedVideos : t.lesson.videos}>
            {videos.length ? <div className="grid gap-4 sm:grid-cols-2">{videos.slice(0, 4).map((v) => <VideoCard key={v.id} video={v} compact />)}</div> : <p className="text-sm text-slate-600">{t.lesson.noVideo}</p>}
            <a href={youtubeSearchUrl(`${topic.name} SSC JE civil${lang === "hi" ? " hindi" : ""}`)} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-brand-700 hover:underline print:hidden">{t.lesson.findMore}</a>
          </Block>
          <Block id="practice" title={t.lesson.practice}>
            <p className="text-sm text-slate-600">{nQuestions ? fmt(t.lesson.practiceText, { n: nQuestions, t: topic.name }) : t.lesson.practiceNone}</p>
            <div className="mt-3 flex flex-wrap gap-2 print:hidden">
              {nQuestions > 0 && <ButtonLink href={p(`/test/topic-${topic.slug}`)}>{t.lesson.takeQuiz}</ButtonLink>}
              <ButtonLink href={p(`/subjects/${subject.slug}/${topic.slug}#questions`)} variant="secondary">{t.lesson.reviewQuestions}</ButtonLink>
            </div>
          </Block>
          {has(lesson.checklist) && <Block id="checklist" title={t.lesson.checklist}><Checklist items={lesson.checklist} /></Block>}
          <section id="my-notes-section" className="scroll-mt-20 rounded-xl border border-slate-200 bg-white p-5 print:hidden sm:p-6">
            <h2 className="mb-3 text-lg font-semibold text-slate-900">{t.lesson.myNotes}</h2>
            <LessonNotes slug={lesson.slug} />
          </section>

          <nav aria-label="Lesson navigation" className="flex justify-between gap-3 border-t border-slate-200 pt-6 text-sm print:hidden">
            {prev ? <Link href={p(`/lessons/${prev.slug}`)} className="text-brand-700 hover:underline">← {prev.title}</Link> : <span />}
            {next ? <Link href={p(`/lessons/${next.slug}`)} className="text-right font-semibold text-brand-700 hover:underline">{t.lesson.next} {next.title} →</Link> : <span />}
          </nav>
        </div>

        <aside className="hidden lg:block print:hidden">
          <div className="sticky top-20 space-y-6">
            <nav aria-label={t.lesson.onPage}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{t.lesson.onPage}</p>
              <ul className="space-y-1 text-sm">{toc.filter(([, , show]) => show).map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-slate-600 hover:text-slate-900">{label}</a></li>)}</ul>
            </nav>
            {related.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{t.lesson.related}</p>
                <ul className="space-y-2 text-sm">{related.map((l) => <li key={l.id}><Link href={p(`/lessons/${l.slug}`)} className="text-brand-700 hover:underline">{l.title}</Link></li>)}</ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
