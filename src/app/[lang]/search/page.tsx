import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/library";
import { PageHeader } from "@/components/ui";
import { getDict } from "@/i18n/server";
import { buildSearchIndex, getContent, getRawContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.search.title };
}

export default async function SearchPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const index = buildSearchIndex(c, await getRawContent());
  return (
    <div>
      <PageHeader eyebrow={t.search.eyebrow} title={t.search.title} />
      <Suspense fallback={<p className="text-slate-500">{t.common.loading}</p>}>
        <SearchClient index={index} subjects={c.subjects.map((s) => ({ slug: s.slug, name: s.name }))} />
      </Suspense>
    </div>
  );
}
