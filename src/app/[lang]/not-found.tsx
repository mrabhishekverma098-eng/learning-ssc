import Link from "next/link";
import { lp } from "@/i18n/config";
import { getDict } from "@/i18n/server";

export default async function NotFound() {
  const { lang, t } = await getDict();
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="text-sm font-medium text-brand-700">404</p>
      <h1 className="mt-1 text-2xl font-bold">{t.notFound.title}</h1>
      <p className="mt-2 text-slate-600">{t.notFound.text}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href={lp(lang, "/")} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white">{t.common.home}</Link>
        <Link href={lp(lang, "/search")} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold">{t.nav.search}</Link>
      </div>
    </div>
  );
}
