"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { LANG_COOKIE, switchLocalePath } from "@/i18n/config";
import type { Lang } from "@/lib/types";

const NAV = [
  { href: "/exam", key: "exam" },
  { href: "/courses", key: "courses" },
  { href: "/videos", key: "videos" },
  { href: "/notes", key: "notes" },
  { href: "/resources", key: "resources" },
  { href: "/practice", key: "practice" },
  { href: "/progress", key: "progress" },
] as const;

function rememberLang(to: Lang) {
  document.cookie = `${LANG_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
}

/** EN / हिन्दी toggle. Remembers the choice (cookie, 1 year) and keeps the current page, query and hash. */
export function LanguageSwitcher({ pathname, compact = false }: { pathname: string; compact?: boolean }) {
  const { lang, t } = useI18n();
  const router = useRouter();
  const go = (to: Lang) => {
    if (to === lang) return;
    rememberLang(to);
    const { search, hash } = window.location;
    router.push(switchLocalePath(pathname || window.location.pathname, to) + search + hash);
  };
  return (
    <div role="group" aria-label={t.nav.language} className={`flex shrink-0 overflow-hidden rounded-lg border border-slate-300 text-sm font-medium ${compact ? "" : ""}`}>
      {(["en", "hi"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => go(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 transition-colors ${lang === l ? "bg-brand-700 text-white" : "bg-white text-slate-700 hover:bg-slate-100"}`}
        >
          {l === "en" ? "English" : "हिन्दी"}
        </button>
      ))}
    </div>
  );
}

/** Header with active-link highlighting. Must sit inside <Suspense>; use SiteHeaderFallback as the fallback. */
export function SiteHeader() {
  return <HeaderView pathname={usePathname()} />;
}

/** Same header without route awareness, so it can be prerendered for any URL. */
export function SiteHeaderFallback() {
  return <HeaderView pathname="" />;
}

function HeaderView({ pathname }: { pathname: string }) {
  const { t, p } = useI18n();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname !== "" && (pathname === p(href) || pathname.startsWith(p(href) + "/"));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link href={p("/")} className="flex shrink-0 items-center gap-2 font-semibold text-slate-900" onClick={() => setOpen(false)}>
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-brand-700 text-sm font-bold text-white">JE</span>
          <span className="hidden sm:inline">{t.meta.siteName}</span>
        </Link>

        <nav aria-label="Main" className="ml-3 hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={p(n.href)}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors ${
                isActive(n.href) ? "bg-brand-50 text-brand-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {t.nav[n.key]}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <form action={p("/search")} role="search" className="hidden md:block">
            <label htmlFor="header-search" className="sr-only">{t.nav.search}</label>
            <input
              id="header-search"
              name="q"
              type="search"
              placeholder={t.nav.searchPlaceholder}
              className="w-44 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none lg:w-52"
            />
          </form>
          <LanguageSwitcher pathname={pathname} />
          <Link href={p("/bookmarks")} className="hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 sm:block" aria-label={t.nav.bookmarks}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 3h12v18l-6-4-6 4z" strokeLinejoin="round" />
            </svg>
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 xl:hidden">
          <form action={p("/search")} role="search" className="mb-2 md:hidden">
            <label htmlFor="mobile-search" className="sr-only">{t.nav.search}</label>
            <input id="mobile-search" name="q" type="search" placeholder={t.nav.searchPlaceholder} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
          </form>
          <div className="grid grid-cols-2 gap-1">
            {[...NAV, { href: "/syllabus", key: "syllabus" as const }, { href: "/glossary", key: "glossary" as const }, { href: "/bookmarks", key: "bookmarks" as const }].map((n) => (
              <Link
                key={n.href}
                href={p(n.href)}
                onClick={() => setOpen(false)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-medium ${isActive(n.href) ? "bg-brand-50 text-brand-800" : "text-slate-700 hover:bg-slate-100"}`}
              >
                {t.nav[n.key]}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
