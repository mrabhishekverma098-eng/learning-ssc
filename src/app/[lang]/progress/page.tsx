import type { Metadata } from "next";
import { ProgressDashboard } from "@/components/progress-dashboard";
import { PageHeader } from "@/components/ui";
import { getDict } from "@/i18n/server";
import { getContent, lessonsOfSubject, orderedLessons } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.progress.title };
}

export default async function ProgressPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const subjects = c.subjects.map((s) => ({ slug: s.slug, name: s.name, section: s.section, lessons: lessonsOfSubject(c, s.id).map((l) => ({ slug: l.slug, title: l.title })) }));
  const first = orderedLessons(c)[0];
  return (
    <div>
      <PageHeader eyebrow={t.progress.eyebrow} title={t.progress.title}>{t.progress.intro}</PageHeader>
      <ProgressDashboard subjects={subjects} nextFallback={first ? { slug: first.slug, title: first.title } : null} />
    </div>
  );
}
