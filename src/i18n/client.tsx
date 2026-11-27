"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Lang } from "@/lib/types";
import { lp } from "./config";
import type { Dict } from "./en";

const I18nContext = createContext<{ lang: Lang; t: Dict } | null>(null);

export function I18nProvider({ lang, t, children }: { lang: Lang; t: Dict; children: ReactNode }) {
  return <I18nContext.Provider value={{ lang, t }}>{children}</I18nContext.Provider>;
}

/** { lang, t, p } where p(path) prefixes the current language. */
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return { ...ctx, p: (path: string) => lp(ctx.lang, path) };
}
