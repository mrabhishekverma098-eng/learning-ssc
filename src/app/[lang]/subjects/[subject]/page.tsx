import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Formula } from "@/components/markdown";
import { CompletedTick, LessonSetProgress } from "@/components/progress-widgets";
import { Breadcrumbs, ButtonLink, EmptyState, LangStatusNote, PageHeader, PriorityBadge, Section, SyllabusBadge } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { fmt, lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";
import { formulasOfTopic, getContent, lessonsOfSubject, lessonsOfTopic, listTests, published, questionsOfTopic, resourcesFor, subjectBySlug, subjectStats, topicsOf } from "@/lib/content";
import { youtubeSearchUrl } from "@/lib/youtube";

export async function generateStaticParams() {
  const c = await getContent("en");
  return c.subjects.map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/subjects/[subject]">): Promise<Metadata> {
  const { lang } = await getDict();
  const s = subjectBySlug(await getContent(lang), (await params).subject);
  return { title: s ? s.name : "Subject" };
}

// Await params inside <Suspense> so the route has a param-free App Shell (runtime re-prerendering after updateTag).
export default function SubjectPage({ params }: PageProps<"/[lang]/subjects/[subject]">) {
  return (
    <Suspense fallback={<p className="py-10 text-slate-500">…</p>}>
      <SubjectPageContent params={params} />
    </Suspense>
  );
}

async function SubjectPageContent({ params }: Pick<PageProps<"/[lang]/subjects/[subject]">, "params">) {
  const { subject: slug } = await params;
  const { lang, t } = await getDict();
  const p = (path: string) => lp(lang, path);
  const c = await getContent(lang);
  const subject = subjectBySlug(c, slug);
  if (!subject) notFound();

  const topics = topicsOf(c, subject.id);
  const core = topics.filter((x) => x.syllabus_status === "core");
  const supp = topics.filter((x) => x.syllabus_status === "supplementary");
  const stats = subjectStats(c, subject.id);
  const lessons = lessonsOfSubject(c, subject.id);
  const videos = [...published(c.videos)]
    .filter((v) => v.subject_id === subject.id)
    .sort((a, b) => Number(b.language === lang) - Number(a.language === lang))
    .map((v) => ({ ...v, topicName: c.topics.find((x) => x.id === v.topic_id)?.name }));
  const resources = resourcesFor(c, subject.id).filter((r) => r.subject_id === subject.id);
  const subjectTest = listTests(c).subjects.find((x) => x.subjectSlug === subject.slug);
  const topicsWithFormulas = topics.map((x) => ({ x, f: formulasOfTopic(c, x.id) })).filter((y) => y.f.length);

  const TopicRow = ({ tp, i }: { tp: (typeof topics)[number]; i: number }) => {
    const tl = lessonsOfTopic(c, tp.id);
    const nq = questionsOfTopic(c, tp.id).length;
    return (
      <li className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link href={p(`/subjects/${subject.slug}/${tp.slug}`)} className="font-semibold text-slate-900 hover:underline">{i + 1}. {tp.name}</Link>
              <SyllabusBadge status={tp.syllabus_status} />
            </div>
            <p className="mt-0.5 text-sm text-slate-600">{tp.overview}</p>
          </div>
          <span className="shrink-0 text-xs text-slate-500">{tl.length} {t.common.lessons} · {nq} {t.common.qs}</span>
        </div>
        {tl.length > 0 && (
          <ul className="mt-2 space-y-1">
            {tl.map((l) => (
              <li key={l.id} className="flex flex-wrap items-center gap-2 text-sm">
                <CompletedTick slug={l.slug} />
                <Link href={p(`/lessons/${l.slug}`)} className="text-brand-700 hover:underline">{l.title}</Link>
                <span className="text-xs text-slate-400">{l.minutes} {t.common.min}</span>
                <LangStatusNote ls={l.ls} compact />
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div>
      <Breadcrumbs items={[{ href: p("/courses"), label: t.nav.courses }, { label: subject.name }]} />
      <PageHeader
        eyebrow={<span className="flex items-center gap-2"><PriorityBadge priority={subject.priority} /> {subject.paper === "I" ? t.common.paperI : t.common.paperBoth}</span>}
        title={subject.name}
        actions={subjectTest && <ButtonLink href={p(`/test/${subjectTest.id}`)}>{t.subject.takeTest}</ButtonLink>}
      >
        {subject.description}
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="rounded-xl border border-slate-200 bg-white p-4"><LessonSetProgress slugs={lessons.map((l) => l.slug)} label={t.subject.yourProgress} /></div>
        <p className="self-center text-sm text-slate-500">{stats.coreTopics} {t.common.topics} · {stats.lessons} {t.common.lessons} · {stats.formulas} {t.common.formulas} · {stats.questions} {t.common.questions} · {stats.videos} {t.common.videos}</p>
      </div>

      <nav aria-label={t.subject.onPage} className="mt-6 flex flex-wrap gap-2 text-sm">
        {[["#topics", t.subject.topics], ["#formulas", t.subject.formulaSheet], ["#videos", t.subject.videos], ["#resources", t.subject.resources], ["#practice", t.subject.practice]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full bg-white px-3 py-1 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50">{l}</a>
        ))}
      </nav>

      <Section id="topics" title={t.subject.topics}>
        <ol className="space-y-3">{core.map((tp, i) => <TopicRow key={tp.id} tp={tp} i={i} />)}</ol>
        {supp.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-1 text-sm font-semibold text-violet-800">{t.subject.supplementaryTopics}</h3>
            <p className="mb-3 text-xs text-slate-500">{t.common.supplementaryNote}</p>
            <ol className="space-y-3">{supp.map((tp, i) => <TopicRow key={tp.id} tp={tp} i={core.length + i} />)}</ol>
          </div>
        )}
      </Section>

      <Section id="formulas" title={t.subject.formulaSheet}>
        {topicsWithFormulas.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {topicsWithFormulas.map(({ x, f }) => (
              <div key={x.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="font-semibold text-slate-900">{x.name}</h3>
                <dl className="mt-2 divide-y divide-slate-100">
                  {f.map((y) => (
                    <div key={y.id} className="py-2">
                      <dt className="text-sm font-medium text-slate-700">{y.name}</dt>
                      <dd><Formula latex={y.latex} />{y.note && <p className="text-xs text-slate-500">{y.note}</p>}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title={t.subject.noFormulas} />
        )}
      </Section>

      <Section id="videos" title={t.subject.videos}>
        {videos.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v) => <VideoCard key={v.id} video={v} />)}</div>
        ) : (
          <EmptyState title={t.subject.noVideos}>
            <a className="text-brand-700 underline" href={youtubeSearchUrl(`SSC JE civil ${subject.name}${lang === "hi" ? " hindi" : ""}`)} target="_blank" rel="noreferrer">{fmt(t.subject.searchYouTube, { s: subject.name })}</a>
          </EmptyState>
        )}
      </Section>

      <Section id="resources" title={t.subject.resources}>
        {resources.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {resources.map((r) => (
              <li key={r.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <a href={r.url} target="_blank" rel="noreferrer" className="font-semibold text-slate-900 hover:underline">{r.title} ↗</a>
                <p className="text-xs text-slate-500">{r.source} · {r.access === "free" ? t.common.free : t.common.paid}</p>
                <p className="mt-1 text-sm text-slate-600">{r.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-600"><Link href={p("/resources")} className="text-brand-700 underline">{t.subject.seeDirectory}</Link></p>
        )}
      </Section>

      <Section id="practice" title={t.subject.practice}>
        <div className="flex flex-wrap gap-2">
          {subjectTest && <ButtonLink href={p(`/test/${subjectTest.id}`)}>{fmt(t.subject.subjectTest, { n: subjectTest.questionCount })}</ButtonLink>}
          {topics.filter((x) => questionsOfTopic(c, x.id).length).map((x) => (
            <ButtonLink key={x.id} href={p(`/test/topic-${x.slug}`)} variant="secondary">{fmt(t.subject.quiz, { t: x.name })}</ButtonLink>
          ))}
        </div>
      </Section>
    </div>
  );
}
