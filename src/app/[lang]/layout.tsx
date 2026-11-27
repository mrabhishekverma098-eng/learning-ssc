import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { Suspense } from "react";
import "katex/dist/katex.min.css";
import "../globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, SiteHeaderFallback } from "@/components/site-header";
import { I18nProvider } from "@/i18n/client";
import { LOCALES } from "@/i18n/config";
import { getDict } from "@/i18n/server";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Devanagari font for Hindi; Latin text and formulas keep Geist / KaTeX fonts.
const notoDeva = Noto_Sans_Devanagari({ variable: "--font-deva", subsets: ["devanagari"], weight: ["400", "500", "600", "700"] });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Every public page is cached content plus client components, so the whole route can be static.
// Requiring that means that after an admin edit (updateTag) the first visit waits for the
// regenerated page instead of receiving an App Shell whose content never streams in, which broke
// client-side navigation (React error #412, "Connection closed") on the first visit after a change.
export const ensureStatic = "navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getDict();
  return {
    title: { default: t.meta.title, template: `%s · ${t.meta.siteName}` },
    description: t.meta.description,
    alternates: { languages: { en: "/en", hi: "/hi" } },
    other: { "content-language": lang },
  };
}

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getDict();
  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} ${notoDeva.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans" data-lang={lang}>
        <I18nProvider lang={lang} t={t}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:shadow"
          >
            {t.nav.skip}
          </a>
          <Suspense fallback={<SiteHeaderFallback />}>
            <SiteHeader />
          </Suspense>
          <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 sm:px-6">
            {children}
          </main>
          <SiteFooter />
        </I18nProvider>
      </body>
    </html>
  );
}
