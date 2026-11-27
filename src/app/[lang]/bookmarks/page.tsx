import type { Metadata } from "next";
import { BookmarksList } from "@/components/progress-dashboard";
import { PageHeader } from "@/components/ui";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.bookmarks.title };
}

export default async function BookmarksPage() {
  const { t } = await getDict();
  return (
    <div>
      <PageHeader eyebrow={t.bookmarks.eyebrow} title={t.bookmarks.title}>{t.bookmarks.intro}</PageHeader>
      <BookmarksList />
    </div>
  );
}
