"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { useHydrated, useLearner } from "@/lib/store";

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

/** "x of y lessons complete" for a set of lesson slugs. */
export function LessonSetProgress({ slugs, label }: { slugs: string[]; label?: string }) {
  const { t } = useI18n();
  const { completed } = useLearner();
  const hydrated = useHydrated();
  const text = label ?? t.courses.progress;
  const done = slugs.filter((s) => completed[s]).length;
  const pct = slugs.length ? (done / slugs.length) * 100 : 0;
  if (!slugs.length) return <p className="text-xs text-slate-500">{t.home.noLessons}</p>;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-600">
        <span>{text}</span>
        <span className="tabular-nums">{hydrated ? `${done}/${slugs.length}` : `–/${slugs.length}`}</span>
      </div>
      <ProgressBar value={hydrated ? pct : 0} label={text} />
    </div>
  );
}

export function CompletedTick({ slug }: { slug: string }) {
  const { t } = useI18n();
  const { completed } = useLearner();
  return completed[slug] ? <span className="text-emerald-600" title={t.common.completed} aria-label={t.common.completed}>✓</span> : null;
}

/** Home-page "Continue learning" card. */
export function ContinueLearning({ firstLesson }: { firstLesson: { slug: string; title: string } | null }) {
  const { t, p } = useI18n();
  const { last, attempts } = useLearner();
  const hydrated = useHydrated();
  const target = last ?? firstLesson;

  return (
    <div className="rounded-xl border border-brand-200 bg-brand-50 p-5">
      <p className="text-sm font-medium text-brand-800">{hydrated && last ? t.home.continue : t.home.startLearning}</p>
      {target ? (
        <Link href={p(`/lessons/${target.slug}`)} className="mt-1 block text-lg font-semibold text-slate-900 hover:underline">
          {target.title} →
        </Link>
      ) : (
        <p className="mt-1 text-slate-700">{t.home.noLessons}</p>
      )}
      {hydrated && attempts[0] && (
        <p className="mt-2 text-sm text-slate-600">
          {t.home.lastTest}{" "}
          <Link href={p(`/results?attempt=${attempts[0].id}`)} className="font-medium text-brand-800 underline">{attempts[0].title}</Link>
        </p>
      )}
    </div>
  );
}
