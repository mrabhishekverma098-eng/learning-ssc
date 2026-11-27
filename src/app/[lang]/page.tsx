import Link from "next/link";
import { ContinueLearning } from "@/components/progress-widgets";
import { Badge, ButtonLink, PriorityBadge, Section } from "@/components/ui";
import { VideoCard } from "@/components/video-card";
import { lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";
import { getContent, listTests, orderedLessons, published, subjectStats } from "@/lib/content";

export default async function Home() {
  const { lang, t } = await getDict();
  const p = (path: string) => lp(lang, path);
  const c = await getContent(lang);
  const first = orderedLessons(c).find((l) => {
    const topic = c.topics.find((x) => x.id === l.topic_id);
    return c.subjects.find((s) => s.id === topic?.subject_id)?.section === "civil";
  });
  const featuredSubjects = c.subjects.filter((s) => s.section === "civil" && s.priority === "High").slice(0, 6);
  const videos = [...published(c.videos)]
    .sort((a, b) => Number(b.language === lang) - Number(a.language === lang))
    .slice(0, 3)
    .map((v) => ({ ...v, subjectName: c.subjects.find((s) => s.id === v.subject_id)?.name }));
  const mocks = listTests(c).mocks.slice(0, 3);
  const QUICK = [
    { href: "/syllabus", title: t.nav.syllabus, text: t.home.quickSyllabus },
    { href: "/notes", title: t.footer.notesFormulas, text: t.home.quickNotes },
    { href: "/practice", title: t.nav.practice, text: t.home.quickPractice },
    { href: "/videos", title: t.footer.videoLibrary, text: t.home.quickVideos },
    { href: "/resources", title: t.nav.resources, text: t.home.quickResources },
    { href: "/progress", title: t.footer.myProgress, text: t.home.quickProgress },
  ];

  return (
    <div>
      <section className="grid items-center gap-6 rounded-2xl bg-gradient-to-br from-brand-800 to-brand-900 p-6 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm font-medium text-brand-100">{t.home.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{t.home.title}</h1>
          <p className="mt-3 max-w-xl text-brand-100">{t.home.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={p("/exam#roadmap")} className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-brand-900 hover:bg-brand-50">{t.home.roadmap}</Link>
            <Link href={p("/practice")} className="rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">{t.home.takeMock}</Link>
          </div>
        </div>
        <div className="text-slate-900">
          <ContinueLearning firstLesson={first ? { slug: first.slug, title: first.title } : null} />
        </div>
      </section>

      <Section title={t.home.glance} action={<Link href={p("/exam")} className="text-sm font-medium text-brand-700 hover:underline">{t.home.fullOverview}</Link>}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2"><h3 className="font-semibold">{t.home.paper1}</h3><Badge>{t.home.paper1Badge}</Badge></div>
            <p className="mt-2 text-sm text-slate-600">{t.home.paper1Line1}</p>
            <p className="mt-1 text-sm text-slate-600">{t.home.paper1Line2}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2"><h3 className="font-semibold">{t.home.paper2}</h3><Badge tone="brand">{t.home.paper2Badge}</Badge></div>
            <p className="mt-2 text-sm text-slate-600">{t.home.paper2Line1}</p>
            <p className="mt-1 text-sm text-slate-600">{t.home.paper2Line2}</p>
          </div>
        </div>
      </Section>

      <Section title={t.home.quick}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {QUICK.map((q) => (
            <Link key={q.href} href={p(q.href)} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm">
              <p className="font-semibold text-slate-900">{q.title}</p>
              <p className="mt-0.5 text-sm text-slate-600">{q.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title={t.home.updates}>
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {c.announcements.slice(0, 4).map((a) => (
            <li key={a.id} className="p-4">
              <div className="flex items-center gap-2">
                {a.pinned ? <Badge tone="accent">{t.common.pinned}</Badge> : null}
                <p className="font-medium text-slate-900">{a.title}</p>
              </div>
              <p className="mt-1 text-sm text-slate-600">{a.body}</p>
              {a.url && (
                <a href={a.url.startsWith("http") ? a.url : p(a.url)} className="mt-1 inline-block text-sm text-brand-700 hover:underline" {...(a.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                  {t.common.open} →
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.home.highPriority} action={<Link href={p("/courses")} className="text-sm font-medium text-brand-700 hover:underline">{t.home.allCourses}</Link>}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredSubjects.map((s) => {
            const st = subjectStats(c, s.id);
            return (
              <Link key={s.id} href={p(`/subjects/${s.slug}`)} className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-sm">
                <PriorityBadge priority={s.priority} />
                <p className="mt-2 font-semibold text-slate-900">{s.name}</p>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{s.description}</p>
                <p className="mt-3 text-xs text-slate-500">{st.topics} {t.common.topics} · {st.lessons} {t.common.lessons} · {st.questions} {t.common.questions} · {st.formulas} {t.common.formulas}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section title={t.home.featured} action={<Link href={p("/videos")} className="text-sm font-medium text-brand-700 hover:underline">{t.home.library}</Link>}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v) => <VideoCard key={v.id} video={v} compact />)}</div>
      </Section>

      <Section title={t.home.mocks} action={<Link href={p("/practice")} className="text-sm font-medium text-brand-700 hover:underline">{t.home.allTests}</Link>}>
        <div className="grid gap-4 md:grid-cols-3">
          {mocks.map((m) => (
            <div key={m.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-semibold text-slate-900">{m.title}</p>
              <p className="mt-1 flex-1 text-sm text-slate-600">{m.description}</p>
              <p className="mt-3 text-xs text-slate-500">{m.questionCount} {t.common.questions} · {m.durationMin} {t.common.min} · +{m.marksCorrect}/−{m.marksWrong}</p>
              <div className="mt-3"><ButtonLink href={p(`/test/${m.id}`)}>{t.common.start}</ButtonLink></div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
