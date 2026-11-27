import { notFound } from "next/navigation";
import { lang as langParam } from "next/root-params";
import type { Lang } from "@/lib/types";
import { isLocale } from "./config";
import { en, type Dict } from "./en";
import { hi } from "./hi";

const DICTS: Record<Lang, Dict> = { en, hi };

/** Current language from the root [lang] segment (Server Components only). */
export async function getLang(): Promise<Lang> {
  const l = await langParam();
  if (!isLocale(l)) notFound();
  return l;
}

export async function getDict(): Promise<{ lang: Lang; t: Dict }> {
  const lang = await getLang();
  return { lang, t: DICTS[lang] };
}

export const dictFor = (lang: Lang): Dict => DICTS[lang];
