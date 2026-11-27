import type { Metadata } from "next";
import { VideoLibrary } from "@/components/library";
import { PageHeader } from "@/components/ui";
import { getDict } from "@/i18n/server";
import { getContent, published } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.videos.eyebrow };
}

export default async function VideosPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const videos = published(c.videos).map((v) => {
    const s = c.subjects.find((x) => x.id === v.subject_id);
    return { ...v, subjectName: s?.name, subjectSlug: s?.slug, topicName: c.topics.find((x) => x.id === v.topic_id)?.name };
  });
  const subjects = c.subjects.filter((s) => videos.some((v) => v.subjectSlug === s.slug)).map((s) => ({ slug: s.slug, name: s.name }));
  return (
    <div>
      <PageHeader eyebrow={t.videos.eyebrow} title={t.videos.title}>{t.videos.intro}</PageHeader>
      <VideoLibrary videos={videos} subjects={subjects} />
    </div>
  );
}
