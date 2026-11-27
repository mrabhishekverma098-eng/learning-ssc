"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { LangStatusNote } from "./badges";
import type { LangStatus } from "@/lib/types";

export function QuestionReveal({ index, stem, options, answer, explanation, kind, ls }: { index: number; stem: string; options: string[]; answer: number; explanation: string; kind: string; ls: LangStatus }) {
  const { t, lang } = useI18n();
  const [shown, setShown] = useState(false);
  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-slate-500">Q{index}</span>
        {kind === "exam-pattern" && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-800">{lang === "hi" ? "परीक्षा-पैटर्न" : "Exam-pattern"}</span>}
        {kind === "numerical" && <span className="rounded-full bg-sky-50 px-2 py-0.5 text-sky-800">{lang === "hi" ? "संख्यात्मक" : "Numerical"}</span>}
        <LangStatusNote ls={ls} compact />
      </div>
      <p className="mt-1 font-medium text-slate-900">{stem}</p>
      <ol className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        {options.map((o, i) => (
          <li key={i} className={`rounded-md px-2 py-1 ${shown && i === answer ? "bg-emerald-50 font-medium text-emerald-900" : "text-slate-700"}`}>
            {String.fromCharCode(65 + i)}. {o}
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => setShown((s) => !s)} aria-expanded={shown} className="mt-2 text-sm font-medium text-brand-700 hover:underline">
        {shown ? t.lesson.hideAnswer : t.lesson.showAnswer}
      </button>
      {shown && <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{explanation}</p>}
    </li>
  );
}

export function PrintButton({ label }: { label?: string }) {
  const { t } = useI18n();
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 print:hidden">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label ?? t.common.printNotes}
    </button>
  );
}
