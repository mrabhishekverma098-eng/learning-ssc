import type { Metadata } from "next";
import { ResourceDirectory } from "@/components/library";
import { PageHeader } from "@/components/ui";
import { getDict } from "@/i18n/server";
import { getContent, published } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.resources.eyebrow };
}

export default async function ResourcesPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const resources = published(c.resources).map((r) => {
    const s = c.subjects.find((x) => x.id === r.subject_id);
    return { ...r, subjectName: s?.name, subjectSlug: s?.slug, topicName: c.topics.find((x) => x.id === r.topic_id)?.name };
  });
  return (
    <div>
      <PageHeader eyebrow={t.resources.eyebrow} title={t.resources.title}>{t.resources.intro}</PageHeader>
      <ResourceDirectory resources={resources} subjects={c.subjects.map((s) => ({ slug: s.slug, name: s.name }))} />
    </div>
  );
}
