import type { Metadata } from "next";
import { NotesLibrary, type NoteRow } from "@/components/library";
import { PageHeader } from "@/components/ui";
import { fmt, lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";
import { getContent, orderedLessons, topicsOf } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.notes.title };
}

export default async function NotesPage() {
  const { lang, t } = await getDict();
  const c = await getContent(lang);
  const lessonRows: NoteRow[] = orderedLessons(c).map((l) => {
    const tp = c.topics.find((x) => x.id === l.topic_id)!;
    const s = c.subjects.find((x) => x.id === tp.subject_id)!;
    return { kind: "lesson", title: l.title, summary: l.summary, href: lp(lang, `/lessons/${l.slug}`), subjectSlug: s.slug, subjectName: s.name, topicName: tp.name, difficulty: l.difficulty, minutes: l.minutes, slug: l.slug, ls: l.ls };
  });
  const sheetRows: NoteRow[] = c.subjects
    .map((s) => {
      const ids = new Set(topicsOf(c, s.id).map((x) => x.id));
      const n = c.formulas.filter((f) => ids.has(f.topic_id)).length;
      return { kind: "formula-sheet" as const, title: fmt(t.notes.sheetTitle, { s: s.name }), summary: fmt(t.notes.sheetSummary, { s: s.name }), href: lp(lang, `/subjects/${s.slug}#formulas`), subjectSlug: s.slug, subjectName: s.name, count: n };
    })
    .filter((r) => r.count > 0);
  return (
    <div>
      <PageHeader eyebrow={t.notes.eyebrow} title={t.notes.title}>{t.notes.intro}</PageHeader>
      <NotesLibrary notes={[...lessonRows, ...sheetRows]} subjects={c.subjects.map((s) => ({ slug: s.slug, name: s.name }))} />
    </div>
  );
}
