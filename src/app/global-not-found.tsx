import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "404 · SSC JE Civil Prep" };

// Shown for URLs that match no route at all (the app has two root layouts: /[lang] and /admin).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="font-sans">
        <div className="mx-auto max-w-md py-24 text-center">
          <p className="text-sm font-medium text-brand-700">404</p>
          <h1 className="mt-1 text-2xl font-bold">Page not found · पृष्ठ नहीं मिला</h1>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/en" className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white">English home</Link>
            <Link href="/hi" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold">हिन्दी होम</Link>
          </div>
        </div>
      </body>
    </html>
  );
}
