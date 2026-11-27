"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import type { SearchItem } from "@/lib/content";
import type { GlossaryTerm, Resource } from "@/lib/types";
import { LanguageBadge, LangStatusNote } from "./badges";
import { CompletedTick } from "./progress-widgets";
import { VideoCard, type VideoCardData } from "./video-card";
import type { LangStatus } from "@/lib/types";

export interface SubjectOption {
  slug: string;
  name: string;
}

const norm = (s: string) => s.toLowerCase().normalize("NFKC");
const matches = (q: string, ...fields: (string | undefined)[]) => {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const hay = norm(fields.filter(Boolean).join(" "));
  return terms.every((t) => hay.includes(t));
};

function FilterBar({ children }: { children: ReactNode }) {
  return <div className="mb-5 grid gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-2 lg:grid-cols-5">{children}</div>;
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  const { t } = useI18n();
  return (
    <label className="text-sm">
      <span className="mb-1 block text-xs font-medium text-slate-500">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm">
        <option value="">{t.common.all}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  const { t } = useI18n();
  return (
    <label className="text-sm">
      <span className="mb-1 block text-xs font-medium text-slate-500">{t.common.search}</span>
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm" />
    </label>
  );
}

function useDifficulties() {
  const { t } = useI18n();
  return [
    { value: "beginner", label: t.common.beginner },
    { value: "intermediate", label: t.common.intermediate },
    { value: "advanced", label: t.common.advanced },
  ];
}

function Count({ text }: { text: string }) {
  return <p className="mb-3 text-sm text-slate-500" role="status">{text}</p>;
}

// ─────────────────────────── Video library ───────────────────────────

export function VideoLibrary({ videos, subjects }: { videos: (VideoCardData & { subjectSlug?: string })[]; subjects: SubjectOption[] }) {
  const { t, lang } = useI18n();
  const difficulties = useDifficulties();
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [kind, setKind] = useState("");
  const [language, setLanguage] = useState("");

  const filtered = videos.filter(
    (v) =>
      (!subject || v.subjectSlug === subject) &&
      (!difficulty || v.difficulty === difficulty) &&
      (!kind || v.kind === kind) &&
      (!language || v.language === language || (language !== "en" && v.language === "mixed")) &&
      (!q || matches(q, v.title, v.description, v.channel, v.topicName, v.subjectName)),
  );
  // Reader's language first inside each subject.
  const sorted = [...filtered].sort((a, b) => Number(b.language === lang) - Number(a.language === lang));
  const groups = subjects.map((s) => ({ ...s, items: sorted.filter((v) => v.subjectSlug === s.slug) })).filter((g) => g.items.length);

  return (
    <div>
      <FilterBar>
        <SearchInput value={q} onChange={setQ} placeholder={t.videos.searchPh} />
        <Select label={t.videos.subject} value={subject} onChange={setSubject} options={subjects.map((s) => ({ value: s.slug, label: s.name }))} />
        <Select label={t.videos.language} value={language} onChange={setLanguage} options={[{ value: "en", label: t.common.english }, { value: "hi", label: t.common.hindi }]} />
        <Select label={t.videos.difficulty} value={difficulty} onChange={setDifficulty} options={difficulties} />
        <Select label={t.videos.type} value={kind} onChange={setKind} options={[{ value: "video", label: t.videos.single }, { value: "playlist", label: t.videos.playlist }]} />
      </FilterBar>
      <Count text={fmt(t.videos.count, { n: filtered.length })} />
      {groups.map((g) => (
        <section key={g.slug} className="mb-10">
          <h2 className="mb-3 text-lg font-semibold text-slate-900"><Link href={`/${lang}/subjects/${g.slug}`} className="hover:underline">{g.name}</Link></h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{g.items.map((v) => <VideoCard key={v.id} video={v} />)}</div>
        </section>
      ))}
      {!filtered.length && <p className="text-slate-600">{t.common.noResults}</p>}
    </div>
  );
}

// ─────────────────────────── Resource directory ───────────────────────────

export type ResourceRow = Resource & { subjectName?: string; subjectSlug?: string; topicName?: string };

export function ResourceDirectory({ resources, subjects }: { resources: ResourceRow[]; subjects: SubjectOption[] }) {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("");
  const [type, setType] = useState("");
  const [access, setAccess] = useState("");
  const [language, setLanguage] = useState("");
  const typeLabel = (k: string) => (t.resources.types as Record<string, string>)[k] ?? k;
  const usedTypes = [...new Set(resources.map((r) => r.type))];

  const filtered = resources.filter(
    (r) =>
      (!subject || r.subjectSlug === subject || (subject === "_general" && !r.subjectSlug)) &&
      (!type || r.type === type) &&
      (!access || r.access === access) &&
      (!language || r.language === language || r.language === "both") &&
      (!q || matches(q, r.title, r.description, r.source, r.subjectName, r.topicName)),
  );

  return (
    <div>
      <FilterBar>
        <SearchInput value={q} onChange={setQ} placeholder={t.resources.searchPh} />
        <Select label={t.videos.subject} value={subject} onChange={setSubject} options={[{ value: "_general", label: t.resources.general }, ...subjects.map((s) => ({ value: s.slug, label: s.name }))]} />
        <Select label={t.resources.type} value={type} onChange={setType} options={usedTypes.map((v) => ({ value: v, label: typeLabel(v) }))} />
        <Select label={t.resources.access} value={access} onChange={setAccess} options={[{ value: "free", label: t.common.free }, { value: "paid", label: t.common.paid }]} />
        <Select label={t.resources.language} value={language} onChange={setLanguage} options={[{ value: "en", label: t.common.english }, { value: "hi", label: t.common.hindi }]} />
      </FilterBar>
      <Count text={fmt(t.resources.count, { n: filtered.length })} />
      <ul className="grid gap-4 md:grid-cols-2">
        {filtered.map((r) => (
          <li key={r.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{typeLabel(r.type)}</span>
              <span className={`rounded-full px-2 py-0.5 font-medium ${r.access === "free" ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>{r.access === "free" ? t.common.free : t.common.paid}</span>
              <LanguageBadge language={r.language} />
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{(t.common as Record<string, string>)[r.difficulty] ?? r.difficulty}</span>
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-800">{r.topicName ?? r.subjectName ?? t.resources.allSubjects}</span>
            </div>
            <h3 className="mt-2 font-semibold text-slate-900">{r.title}</h3>
            <p className="text-xs text-slate-500">{t.resources.source}: {r.source}</p>
            <p className="mt-2 flex-1 text-sm text-slate-600">{r.description}</p>
            <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-400">
              <span>{r.license}{r.last_verified && ` · ${fmt(t.common.lastVerified, { d: r.last_verified })}`}</span>
              <a href={r.url} target="_blank" rel="noreferrer" className="shrink-0 rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-800">{t.common.open} ↗</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─────────────────────────── Notes library ───────────────────────────

export interface NoteRow {
  kind: "lesson" | "formula-sheet";
  title: string;
  summary: string;
  href: string;
  subjectSlug: string;
  subjectName: string;
  topicName?: string;
  difficulty?: string;
  minutes?: number;
  slug?: string;
  count?: number;
  ls?: LangStatus;
}

export function NotesLibrary({ notes, subjects }: { notes: NoteRow[]; subjects: SubjectOption[] }) {
  const { t } = useI18n();
  const difficulties = useDifficulties();
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [kind, setKind] = useState("");

  const filtered = notes.filter(
    (n) => (!subject || n.subjectSlug === subject) && (!difficulty || n.difficulty === difficulty) && (!kind || n.kind === kind) && (!q || matches(q, n.title, n.summary, n.topicName, n.subjectName)),
  );

  return (
    <div>
      <FilterBar>
        <SearchInput value={q} onChange={setQ} placeholder={t.notes.searchPh} />
        <Select label={t.videos.subject} value={subject} onChange={setSubject} options={subjects.map((s) => ({ value: s.slug, label: s.name }))} />
        <Select label={t.notes.contentType} value={kind} onChange={setKind} options={[{ value: "lesson", label: t.notes.lessonNotes }, { value: "formula-sheet", label: t.notes.formulaSheets }]} />
        <Select label={t.videos.difficulty} value={difficulty} onChange={setDifficulty} options={difficulties} />
      </FilterBar>
      <Count text={fmt(t.notes.count, { n: filtered.length })} />
      <ul className="grid gap-3 md:grid-cols-2">
        {filtered.map((n) => (
          <li key={n.href}>
            <Link href={n.href} className="block h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className={`rounded-full px-2 py-0.5 font-medium ${n.kind === "lesson" ? "bg-brand-50 text-brand-800" : "bg-amber-50 text-amber-800"}`}>{n.kind === "lesson" ? t.notes.notesTag : t.notes.sheetTag}</span>
                <span className="text-slate-500">{n.subjectName}</span>
                {n.difficulty && <span className="text-slate-500">· {(t.common as Record<string, string>)[n.difficulty]}</span>}
                {n.minutes && <span className="text-slate-500">· {n.minutes} {t.common.min}</span>}
                {n.count !== undefined && <span className="text-slate-500">· {n.count} {t.common.formulas}</span>}
                {n.ls && <LangStatusNote ls={n.ls} compact />}
                {n.slug && <span className="ml-auto"><CompletedTick slug={n.slug} /></span>}
              </div>
              <p className="mt-1.5 font-semibold text-slate-900">{n.title}</p>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{n.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─────────────────────────── Glossary ───────────────────────────

export function GlossaryBrowser({ terms, subjects }: { terms: (GlossaryTerm & { subjectSlug?: string })[]; subjects: SubjectOption[] }) {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("");
  const filtered = terms.filter((g) => (!subject || g.subjectSlug === subject) && (!q || matches(q, g.term_en, g.term_hi, g.definition_en, g.definition_hi)));
  return (
    <div>
      <FilterBar>
        <SearchInput value={q} onChange={setQ} placeholder={t.glossary.filter} />
        <Select label={t.videos.subject} value={subject} onChange={setSubject} options={subjects.map((s) => ({ value: s.slug, label: s.name }))} />
      </FilterBar>
      <Count text={fmt(t.glossary.count, { n: filtered.length })} />
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr><th className="px-4 py-2 font-medium">{t.glossary.english}</th><th className="px-4 py-2 font-medium">{t.glossary.hindi}</th><th className="px-4 py-2 font-medium"></th></tr>
          </thead>
          <tbody>
            {filtered.map((g) => (
              <tr key={g.id} id={`g-${g.id}`} className="scroll-mt-24 border-t border-slate-100 align-top">
                <td className="px-4 py-2 font-medium text-slate-900" lang="en">{g.term_en}</td>
                <td className="px-4 py-2 text-slate-900" lang="hi">{g.term_hi}</td>
                <td className="px-4 py-2 text-slate-600">{lang === "hi" ? g.definition_hi || g.definition_en : g.definition_en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─────────────────────────── Global search ───────────────────────────

export function SearchClient({ index, subjects }: { index: SearchItem[]; subjects: SubjectOption[] }) {
  const initial = useSearchParams().get("q") ?? "";
  // Re-mount when the URL query changes (e.g. a search from the header while already on this page).
  return <SearchInner key={initial} initial={initial} index={index} subjects={subjects} />;
}

function SearchInner({ initial, index, subjects }: { initial: string; index: SearchItem[]; subjects: SubjectOption[] }) {
  const { t, p } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState(initial);
  const [type, setType] = useState("");
  const [subject, setSubject] = useState("");

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const terms = norm(q).split(/\s+/).filter(Boolean);
    return index
      .filter((it) => (!type || it.type === type) && (!subject || it.subject === subject) && matches(q, it.title, it.text, it.subjectName))
      .map((it) => {
        const ti = norm(it.title);
        const score = terms.reduce((s, term) => s + (ti.includes(term) ? 3 : 1), 0) + (ti.startsWith(terms[0] ?? "") ? 2 : 0);
        return { it, score };
      })
      .sort((a, b) => b.score - a.score)
      .map((r) => r.it);
  }, [index, q, type, subject]);

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.replace(p(`/search?q=${encodeURIComponent(q)}`));
        }}
        className="mb-4"
      >
        <label htmlFor="search-page-input" className="sr-only">{t.search.label}</label>
        <input
          id="search-page-input"
          type="search"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.search.placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base shadow-sm focus:border-brand-500 focus:outline-none"
        />
      </form>
      <div className="mb-5 grid gap-2 sm:grid-cols-2 lg:w-2/3">
        <Select label={t.notes.contentType} value={type} onChange={setType} options={Object.entries(t.search.types).map(([value, label]) => ({ value, label }))} />
        <Select label={t.videos.subject} value={subject} onChange={setSubject} options={subjects.map((s) => ({ value: s.slug, label: s.name }))} />
      </div>
      {q.trim() ? (
        <>
          <Count text={fmt(t.search.count, { n: results.length })} />
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {results.slice(0, 100).map((r, i) => (
              <li key={`${r.href}-${i}`}>
                {r.external ? (
                  <a href={r.href} target="_blank" rel="noreferrer" className="block p-4 hover:bg-slate-50"><ResultBody r={r} /></a>
                ) : (
                  <Link href={p(r.href)} className="block p-4 hover:bg-slate-50"><ResultBody r={r} /></Link>
                )}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-slate-600">{t.search.hint}</p>
      )}
    </div>
  );
}

function ResultBody({ r }: { r: SearchItem }) {
  const { t } = useI18n();
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">{t.search.types[r.type]}</span>
        {r.subjectName && <span className="text-slate-500">{r.subjectName}</span>}
        {r.external && <span className="text-slate-400">{t.common.external} ↗</span>}
      </div>
      <p className="mt-1 font-medium text-slate-900">{r.title}</p>
      <p className="mt-0.5 line-clamp-2 text-sm text-slate-600">{r.text.replace(/[#*$\\`_]/g, "").slice(0, 220)}</p>
    </>
  );
}
