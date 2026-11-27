import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookmarkButton } from "@/components/bookmark-button";
import { Checklist } from "@/components/lesson-actions";
import { Formula, Markdown } from "@/components/markdown";
import { QuestionReveal } from "@/components/practice-widgets";
import { CompletedTick } from "@/components/progress-widgets";
import { Breadcrumbs, ButtonLink, DifficultyBadge, EmptyState, LangStatusNote, PageHeader, Section, SyllabusBadge } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { fmt, lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";
import { formulasOfTopic, getContent, lessonsOfTopic, questionsOfTopic, resourcesFor, topicBySlug, topicsOf, videosFor } from "@/lib/content";
import { youtubeSearchUrl } from "@/lib/youtube";

export async function generateStaticParams() {
  const c = await getContent("en");
  return c.topics.map((x) => ({ subject: c.subjects.find((s) => s.id === x.subject_id)!.slug, topic: x.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/subjects/[subject]/[topic]">): Promise<Metadata> {
  const { lang } = await getDict();
  const found = topicBySlug(await getContent(lang), (await params).topic);
  return { title: found ? `${found.topic.name} · ${found.subject.name}` : "Topic" };
}

export default function TopicPage({ params }: PageProps<"/[lang]/subjects/[subject]/[topic]">) {
  return (
    <Suspense fallback={<p className="py-10 text-slate-500">…</p>}>
      <TopicPageContent params={params} />
    </Suspense>
  );
}

async function TopicPageContent({ params }: Pick<PageProps<"/[lang]/subjects/[subject]/[topic]">, "params">) {
  const { subject: subjectSlug, topic: topicSlug } = await params;
  const { lang, t } = await getDict();
  const p = (path: string) => lp(lang, path);
  const c = await getContent(lang);
  const found = topicBySlug(c, topicSlug);
  if (!found || found.subject.slug !== subjectSlug) notFound();
  const { topic, subject } = found;

  const lessons = lessonsOfTopic(c, topic.id);
  const formulas = formulasOfTopic(c, topic.id);
  const questions = questionsOfTopic(c, topic.id);
  const pattern = questions.filter((q) => q.kind === "exam-pattern");
  const important = questions.filter((q) => q.kind !== "exam-pattern");
  const { videos, fallback } = videosFor(c, { subjectId: subject.id, topicId: topic.id });
  const resources = resourcesFor(c, subject.id).filter((r) => r.topic_id === topic.id || r.subject_id === subject.id);
  const siblings = topicsOf(c, subject.id);
  const idx = siblings.findIndex((x) => x.id === topic.id);
  const checklist = lessons.flatMap((l) => l.checklist);
  const mistakes = lessons.map((l) => l.mistakes).filter(Boolean).join("\n\n");
  const shortNotes = lessons[0]?.short_notes;

  return (
    <div>
      <Breadcrumbs items={[{ href: p("/courses"), label: t.nav.courses }, { href: p(`/subjects/${subject.slug}`), label: subject.name }, { label: topic.name }]} />
      <PageHeader
        eyebrow={<span className="flex flex-wrap items-center gap-2">{fmt(t.topic.eyebrow, { i: idx + 1, n: siblings.length, s: subject.name })} <SyllabusBadge status={topic.syllabus_status} /></span>}
        title={topic.name}
        actions={
          <>
            <BookmarkButton item={{ key: `topic:${topic.slug}`, title: topic.name, href: `/subjects/${subject.slug}/${topic.slug}`, type: "topic" }} />
            {questions.length > 0 && <ButtonLink href={p(`/test/topic-${topic.slug}`)}>{t.topic.takeQuiz}</ButtonLink>}
          </>
        }
      >
        {topic.overview}
        {topic.altName && <span className="mt-1 block text-sm text-slate-400" lang={lang === "hi" ? "en" : "hi"}>{topic.altName}</span>}
      </PageHeader>

      {topic.syllabus_status === "supplementary" ? (
        <p className="mb-4 rounded-lg bg-violet-50 px-3 py-2 text-sm text-violet-900">{t.common.supplementaryNote}</p>
      ) : topic.official_ref ? (
        <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900"><strong>{t.topic.officialLine}:</strong> {topic.official_ref}</p>
      ) : null}

      <nav aria-label={t.subject.onPage} className="flex flex-wrap gap-2 text-sm">
        {[["#subtopics", t.topic.subtopics], ["#lessons", t.topic.lessons], ["#short-notes", t.topic.shortNotes], ["#formulas", t.topic.formulas], ["#mistakes", t.topic.mistakes], ["#questions", t.topic.questions], ["#checklist", t.topic.checklist], ["#videos", t.topic.videos], ["#resources", t.topic.references]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full bg-white px-3 py-1 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50">{l}</a>
        ))}
      </nav>

      <Section id="subtopics" title={t.topic.subtopics}>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {topic.subtopics.map((s) => <li key={s} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">{s}</li>)}
        </ul>
      </Section>

      <Section id="lessons" title={t.topic.lessons}>
        {lessons.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {lessons.map((l) => (
              <li key={l.id}>
                <Link href={p(`/lessons/${l.slug}`)} className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <DifficultyBadge level={l.difficulty} />
                    <span className="text-slate-500">{l.minutes} {t.common.min}</span>
                    <LangStatusNote ls={l.ls} compact />
                    <span className="ml-auto"><CompletedTick slug={l.slug} /></span>
                  </div>
                  <p className="mt-1.5 font-semibold text-slate-900">{l.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{l.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title={t.topic.lessonPending}>{t.topic.lessonPendingText}</EmptyState>
        )}
      </Section>

      {shortNotes && (
        <Section id="short-notes" title={t.topic.shortNotes}>
          <div className="rounded-xl border border-slate-200 bg-white p-5"><Markdown lang={lang}>{shortNotes}</Markdown></div>
        </Section>
      )}

      <Section id="formulas" title={t.topic.formulas}>
        {formulas.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {formulas.map((f) => (
              <div key={f.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-medium text-slate-700">{f.name}</p>
                <Formula latex={f.latex} />
                {f.note && <p className="text-xs text-slate-500">{f.note}</p>}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-600">{t.topic.noFormulas}</p>
        )}
      </Section>

      {mistakes && (
        <Section id="mistakes" title={t.topic.mistakes}>
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5"><Markdown lang={lang}>{mistakes}</Markdown></div>
        </Section>
      )}

      <Section id="questions" title={t.topic.questionsTitle} action={questions.length > 0 ? <Link href={p(`/test/topic-${topic.slug}`)} className="text-sm font-medium text-brand-700 hover:underline">{t.topic.attemptQuiz}</Link> : undefined}>
        {questions.length ? (
          <>
            {pattern.length > 0 && (
              <>
                <h3 className="mb-2 text-sm font-semibold text-slate-700">{t.topic.examPattern}</h3>
                <ol className="mb-6 space-y-3">{pattern.map((q, i) => <QuestionReveal key={q.id} index={i + 1} {...q} />)}</ol>
              </>
            )}
            {important.length > 0 && (
              <>
                <h3 className="mb-2 text-sm font-semibold text-slate-700">{t.topic.important}</h3>
                <ol className="space-y-3">{important.map((q, i) => <QuestionReveal key={q.id} index={i + 1} {...q} />)}</ol>
              </>
            )}
          </>
        ) : (
          <EmptyState title={t.topic.noQuestions} />
        )}
      </Section>

      {checklist.length > 0 && (
        <Section id="checklist" title={t.topic.revision}>
          <Checklist items={checklist} />
        </Section>
      )}

      <Section id="videos" title={fallback ? t.topic.relatedVideos : t.topic.videos}>
        {fallback && videos.length > 0 && <p className="mb-3 text-sm text-slate-600">{t.topic.relatedVideosNote}</p>}
        {videos.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{videos.slice(0, 6).map((v) => <VideoCard key={v.id} video={v} compact />)}</div>}
        <a href={youtubeSearchUrl(`${topic.name} ${subject.name} SSC JE civil${lang === "hi" ? " hindi" : ""}`)} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-brand-700 hover:underline">
          {fmt(t.topic.searchTopic, { t: topic.name })}
        </a>
      </Section>

      <Section id="resources" title={t.topic.references}>
        {resources.length ? (
          <ul className="space-y-2">
            {resources.map((r) => (
              <li key={r.id} className="text-sm">
                <a href={r.url} target="_blank" rel="noreferrer" className="font-medium text-brand-700 hover:underline">{r.title} ↗</a>
                <span className="text-slate-500"> · {r.source} · {r.access === "free" ? t.common.free : t.common.paid}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-600"><Link href={p("/resources")} className="text-brand-700 underline">{t.topic.browseDirectory}</Link></p>
        )}
      </Section>

      <nav aria-label="Topic navigation" className="mt-12 flex justify-between gap-3 border-t border-slate-200 pt-6 text-sm">
        {idx > 0 ? <Link href={p(`/subjects/${subject.slug}/${siblings[idx - 1].slug}`)} className="text-brand-700 hover:underline">← {siblings[idx - 1].name}</Link> : <span />}
        {idx < siblings.length - 1 ? <Link href={p(`/subjects/${subject.slug}/${siblings[idx + 1].slug}`)} className="text-right text-brand-700 hover:underline">{siblings[idx + 1].name} →</Link> : <span />}
      </nav>
    </div>
  );
}
