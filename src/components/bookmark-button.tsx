"use client";

import { useI18n } from "@/i18n/client";
import { learner, useLearner, type Bookmark } from "@/lib/store";

/** item.href is a path WITHOUT language prefix, e.g. "/lessons/x". */
export function BookmarkButton({ item, compact = false }: { item: Omit<Bookmark, "at">; compact?: boolean }) {
  const { t } = useI18n();
  const { bookmarks } = useLearner();
  const saved = bookmarks.some((b) => b.key === item.key);
  const label = saved ? t.common.removeBookmark : t.common.bookmark;

  return (
    <button
      type="button"
      onClick={() => learner.toggleBookmark(item)}
      aria-pressed={saved}
      aria-label={compact ? `${label}: ${item.title}` : undefined}
      title={label}
      className={
        compact
          ? `shrink-0 rounded-md p-1.5 ${saved ? "text-amber-600" : "text-slate-400 hover:text-slate-700"}`
          : `inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium ${saved ? "border-amber-300 bg-amber-50 text-amber-800" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`
      }
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M6 3h12v18l-6-4-6 4z" strokeLinejoin="round" />
      </svg>
      {!compact && (saved ? t.common.bookmarked : t.common.bookmark)}
    </button>
  );
}
