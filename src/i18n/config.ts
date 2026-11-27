import type { Lang } from "@/lib/types";

export const LOCALES: Lang[] = ["en", "hi"];
export const DEFAULT_LOCALE: Lang = "en";
export const LANG_COOKIE = "lang";

export const isLocale = (v: string | undefined | null): v is Lang => v === "en" || v === "hi";

/** Prefix an app path with the language: lp("hi", "/exam") → "/hi/exam". External URLs pass through. */
export function lp(lang: Lang, path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "/" || path === "") return `/${lang}`;
  return `/${lang}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Swap the language segment of a pathname: /en/exam → /hi/exam. */
export function switchLocalePath(pathname: string, to: Lang): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

/** Fill {placeholders}: fmt("{n} lessons", { n: 3 }) → "3 lessons". */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export const LOCALE_TAG: Record<Lang, string> = { en: "en-IN", hi: "hi-IN" };
