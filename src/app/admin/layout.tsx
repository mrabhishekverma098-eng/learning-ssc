import type { Metadata } from "next";
import { Geist, Noto_Sans_Devanagari } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import "katex/dist/katex.min.css";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const notoDeva = Noto_Sans_Devanagari({ variable: "--font-deva", subsets: ["devanagari"], weight: ["400", "600"] });

export const metadata: Metadata = { title: { default: "Admin · SSC JE Civil", template: "%s · Admin" }, robots: { index: false, follow: false } };

// The admin has its own root layout (outside the /[lang] tree). Pages read cookies, so they render inside Suspense.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${notoDeva.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
            <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-slate-900 text-sm font-bold text-white">JE</span>
            <span className="font-semibold">Content admin</span>
            <Link href="/en" className="ml-auto text-sm text-brand-700 hover:underline">View site (EN)</Link>
            <Link href="/hi" className="text-sm text-brand-700 hover:underline">साइट देखें (HI)</Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 sm:px-6">
          <Suspense fallback={<p className="text-slate-500">Loading admin…</p>}>{children}</Suspense>
        </main>
      </body>
    </html>
  );
}
