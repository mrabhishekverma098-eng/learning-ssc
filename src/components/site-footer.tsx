import Link from "next/link";
import { lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";

export async function SiteFooter() {
  const { lang, t } = await getDict();
  const p = (path: string) => lp(lang, path);
  return (
    <footer className="border-t border-slate-200 bg-white print:hidden">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm text-slate-600 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-semibold text-slate-900">{t.meta.siteName}</p>
          <p className="mt-2 max-w-xs">
            {t.footer.about}{" "}
            <a className="text-brand-700 underline" href="https://ssc.gov.in" target="_blank" rel="noreferrer">ssc.gov.in</a>
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">{t.footer.study}</p>
          <ul className="mt-2 space-y-1">
            <li><Link href={p("/syllabus")} className="hover:text-slate-900">{t.nav.syllabus}</Link></li>
            <li><Link href={p("/courses")} className="hover:text-slate-900">{t.nav.courses}</Link></li>
            <li><Link href={p("/notes")} className="hover:text-slate-900">{t.footer.notesFormulas}</Link></li>
            <li><Link href={p("/videos")} className="hover:text-slate-900">{t.footer.videoLibrary}</Link></li>
            <li><Link href={p("/glossary")} className="hover:text-slate-900">{t.nav.glossary}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-900">{t.footer.practice}</p>
          <ul className="mt-2 space-y-1">
            <li><Link href={p("/practice")} className="hover:text-slate-900">{t.footer.quizzes}</Link></li>
            <li><Link href={p("/progress")} className="hover:text-slate-900">{t.footer.myProgress}</Link></li>
            <li><Link href={p("/resources")} className="hover:text-slate-900">{t.footer.resourceDirectory}</Link></li>
            <li><Link href="/admin" className="hover:text-slate-900">{t.footer.admin}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
