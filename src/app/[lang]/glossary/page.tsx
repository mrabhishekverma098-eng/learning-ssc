import type { Metadata } from "next";
import { GlossaryBrowser } from "@/components/library";
import { PageHeader } from "@/components/ui";
import { getDict } from "@/i18n/server";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.glossary.eyebrow };
}

export default async function GlossaryPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const terms = c.glossary.map((g) => ({ ...g, subjectSlug: c.subjects.find((s) => s.id === g.subject_id)?.slug }));
  const subjects = c.subjects.filter((s) => terms.some((g) => g.subjectSlug === s.slug)).map((s) => ({ slug: s.slug, name: s.name }));
  return (
    <div>
      <PageHeader eyebrow={t.glossary.eyebrow} title={t.glossary.title}>{t.glossary.intro}</PageHeader>
      <GlossaryBrowser terms={terms} subjects={subjects} />
    </div>
  );
}
