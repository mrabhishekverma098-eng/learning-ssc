"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { learner, useHydrated, useLearner } from "@/lib/store";
import { BookmarkButton } from "./bookmark-button";

/** Records the visit, and offers "mark complete" plus a bookmark toggle. */
export function LessonActions({ slug, title }: { slug: string; title: string }) {
  const { t } = useI18n();
  const { completed } = useLearner();
  const hydrated = useHydrated();
  const done = Boolean(completed[slug]);

  useEffect(() => {
    learner.visit(slug, title);
  }, [slug, title]);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={!hydrated}
        onClick={() => learner.setCompleted(slug, !done)}
        aria-pressed={done}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${done ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-brand-700 text-white hover:bg-brand-800"}`}
      >
        {done ? t.lesson.completed : t.lesson.markComplete}
      </button>
      <BookmarkButton item={{ key: `lesson:${slug}`, title, href: `/lessons/${slug}`, type: "lesson" }} />
    </div>
  );
}

/** Private notes for a lesson, saved in the browser. */
export function LessonNotes({ slug }: { slug: string }) {
  const { t } = useI18n();
  const { notes } = useLearner();
  const hydrated = useHydrated();
  const [draft, setDraft] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const value = draft ?? notes[slug] ?? "";

  return (
    <div>
      <label htmlFor="my-notes" className="sr-only">{t.lesson.myNotes}</label>
      <textarea
        id="my-notes"
        rows={5}
        disabled={!hydrated}
        value={value}
        onChange={(e) => {
          setDraft(e.target.value);
          setSaved(false);
        }}
        placeholder={t.lesson.notesPlaceholder}
        className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-brand-500 focus:outline-none"
      />
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            learner.saveNote(slug, value);
            setDraft(null);
            setSaved(true);
          }}
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-slate-700"
        >
          {t.lesson.saveNote}
        </button>
        <span role="status" className="text-sm text-emerald-700">{saved ? t.lesson.saved : ""}</span>
      </div>
    </div>
  );
}

/** Interactive revision checklist (ticks last for the session; lesson completion is what's persisted). */
export function Checklist({ items }: { items: string[] }) {
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i}>
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 hover:bg-slate-50">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 accent-brand-700"
              checked={ticked.has(i)}
              onChange={() =>
                setTicked((prev) => {
                  const n = new Set(prev);
                  if (n.has(i)) n.delete(i);
                  else n.add(i);
                  return n;
                })
              }
            />
            <span className={`text-sm ${ticked.has(i) ? "text-slate-400 line-through" : "text-slate-800"}`}>{it}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
