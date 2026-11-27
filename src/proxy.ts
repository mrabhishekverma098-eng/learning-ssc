import { NextResponse, type NextRequest } from "next/server";

// Language routing: every public page lives under /en or /hi.
// Requests without a language prefix (/, /exam, old bookmarks…) are redirected to the remembered
// language (cookie set by the language switcher), else the browser's preference, else English.

const LOCALES = ["en", "hi"];

function preferredLang(req: NextRequest): string {
  const cookie = req.cookies.get("lang")?.value;
  if (cookie && LOCALES.includes(cookie)) return cookie;
  const accept = req.headers.get("accept-language") ?? "";
  const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  return first.startsWith("hi") ? "hi" : "en";
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const seg = pathname.split("/")[1];
  if (LOCALES.includes(seg)) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/${preferredLang(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, the API, the admin and any file with an extension.
  matcher: ["/((?!_next|api|admin|.*\\..*).*)"],
};
