import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TestEngine } from "@/components/test-engine";
import { getDict } from "@/i18n/server";
import { allTestIds, getContent, getTestDefinition } from "@/lib/content";

export async function generateStaticParams() {
  return allTestIds(await getContent("en")).map((testId) => ({ testId }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/test/[testId]">): Promise<Metadata> {
  const { lang } = await getDict();
  const def = getTestDefinition(await getContent(lang), (await params).testId);
  return { title: def ? def.title : "Test", robots: { index: false } };
}

export default function TestPage({ params }: PageProps<"/[lang]/test/[testId]">) {
  return (
    <Suspense fallback={<p className="py-10 text-slate-500">…</p>}>
      <TestPageContent params={params} />
    </Suspense>
  );
}

async function TestPageContent({ params }: Pick<PageProps<"/[lang]/test/[testId]">, "params">) {
  const { testId } = await params;
  const { lang } = await getDict();
  const def = getTestDefinition(await getContent(lang), testId);
  if (!def) notFound();
  // Only metadata is shipped; questions are sampled per attempt by /api/tests/[testId] (both languages).
  const { subjectSlug: _subject, ...meta } = def;
  void _subject;
  return <TestEngine def={meta} />;
}
