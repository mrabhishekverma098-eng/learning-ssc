import type { Metadata } from "next";
import { Suspense } from "react";
import { ResultsPage } from "@/components/result-view";
import { getDict } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.results.title, robots: { index: false } };
}

export default async function Results() {
  const { t } = await getDict();
  return (
    <Suspense fallback={<p className="text-slate-500">{t.results.loading}</p>}>
      <ResultsPage />
    </Suspense>
  );
}
