"use client";

import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import type { LangStatus } from "@/lib/types";

const DIFF: Record<string, string> = {
  beginner: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  intermediate: "bg-amber-50 text-amber-800 ring-amber-200",
  advanced: "bg-rose-50 text-rose-800 ring-rose-200",
};

const pill = "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset";

export function DifficultyBadge({ level }: { level: string }) {
  const { t } = useI18n();
  const label = (t.common as Record<string, string>)[level] ?? level;
  return <span className={`${pill} ${DIFF[level] ?? DIFF.beginner}`}>{label}</span>;
}

export function PriorityBadge({ priority }: { priority: string }) {
  const { t } = useI18n();
  const tone = priority === "High" ? "bg-rose-50 text-rose-800 ring-rose-200" : priority === "Medium" ? "bg-amber-50 text-amber-800 ring-amber-200" : "bg-slate-100 text-slate-700 ring-slate-200";
  const label = (t.common as Record<string, string>)[priority] ?? priority;
  return <span className={`${pill} ${tone}`}>{fmt(t.common.priority, { p: label })}</span>;
}

export function SyllabusBadge({ status }: { status: "core" | "supplementary" }) {
  const { t } = useI18n();
  if (status === "core") return null;
  return (
    <span className={`${pill} bg-violet-50 text-violet-800 ring-violet-200`} title={t.common.supplementaryNote}>
      {t.common.supplementary}
    </span>
  );
}

export function LanguageBadge({ language }: { language: string }) {
  const { t } = useI18n();
  const label = language === "hi" ? t.common.hindi : language === "both" || language === "mixed" ? t.common.bothLanguages : t.common.english;
  return <span className={`${pill} bg-sky-50 text-sky-800 ring-sky-200`}>{label}</span>;
}

/** Notice shown on Hindi pages when the text is a draft translation or an English fallback. */
export function LangStatusNote({ ls, compact = false }: { ls: LangStatus; compact?: boolean }) {
  const { lang, t } = useI18n();
  if (lang === "en" || ls === "native") return null;
  const draft = ls === "draft";
  if (compact)
    return (
      <span className={`${pill} ${draft ? "bg-amber-50 text-amber-800 ring-amber-200" : "bg-slate-100 text-slate-600 ring-slate-200"}`}>
        {draft ? "समीक्षाधीन" : t.common.englishOnly}
      </span>
    );
  return (
    <p role="note" className={`rounded-lg px-3 py-2 text-sm ${draft ? "bg-amber-50 text-amber-900" : "bg-slate-100 text-slate-700"}`}>
      {draft ? t.common.translationDraft : t.common.translationMissing}
    </p>
  );
}
