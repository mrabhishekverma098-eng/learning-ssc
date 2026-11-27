"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { fmt, LOCALE_TAG } from "@/i18n/config";
import { accuracyBy, itemText, learner, scoreAttempt, topicPerformance, useHydrated, useLearner, type Attempt } from "@/lib/store";

const pct = (n: number) => `${Math.round(n)}%`;
const mins = (s: number) => `${Math.floor(s / 60)}m ${s % 60}s`;

export function ResultsPage() {
  const params = useSearchParams();
  const id = params.get("attempt");
  const { attempts } = useLearner();
  const hydrated = useHydrated();
  const { t, p } = useI18n();

  if (!hydrated) return <p className="text-slate-500">{t.results.loading}</p>;
  if (id) {
    const attempt = attempts.find((a) => a.id === id);
    if (!attempt)
      return (
        <p className="text-slate-600">
          {t.results.notFound} <Link className="text-brand-700 underline" href={p("/results")}>{t.results.seeAll}</Link>
        </p>
      );
    return <AttemptResult attempt={attempt} />;
  }
  return <AttemptHistory attempts={attempts} />;
}

function AttemptHistory({ attempts }: { attempts: Attempt[] }) {
  const { lang, t, p } = useI18n();
  if (!attempts.length)
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
        <p className="font-medium">{t.results.none}</p>
        <p className="mt-1 text-sm text-slate-600"><Link href={p("/practice")} className="text-brand-700 underline">{t.results.noneText}</Link></p>
      </div>
    );
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">{t.results.allAttempts}</h1>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-4 py-2 font-medium">{t.results.test}</th>
              <th className="px-4 py-2 font-medium">{t.results.date}</th>
              <th className="px-4 py-2 font-medium">{t.results.score}</th>
              <th className="px-4 py-2 font-medium">{t.results.accuracy}</th>
              <th className="px-4 py-2 font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {attempts.map((a) => {
              const s = scoreAttempt(a);
              return (
                <tr key={a.id} className="border-t border-slate-100">
                  <td className="px-4 py-2"><Link href={p(`/results?attempt=${a.id}`)} className="font-medium text-slate-900 hover:underline">{a.title}</Link></td>
                  <td className="whitespace-nowrap px-4 py-2 text-slate-600">{new Date(a.finishedAt).toLocaleString(LOCALE_TAG[lang])}</td>
                  <td className="whitespace-nowrap px-4 py-2 tabular-nums">{s.score} / {s.maxScore}</td>
                  <td className="px-4 py-2 tabular-nums">{pct(s.accuracy)}</td>
                  <td className="whitespace-nowrap px-4 py-2 text-right">
                    <Link href={p(`/test/${a.testId}`)} className="text-brand-700 hover:underline">{t.results.retake}</Link>
                    <button type="button" onClick={() => learner.deleteAttempt(a.id)} className="ml-3 text-slate-400 hover:text-rose-700">{t.results.delete}</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type Filter = "all" | "wrong" | "skipped" | "marked" | "correct";

function AttemptResult({ attempt }: { attempt: Attempt }) {
  const { lang, t, p } = useI18n();
  const s = scoreAttempt(attempt);
  const [filter, setFilter] = useState<Filter>("all");

  const bySubject = useMemo(() => {
    const names = new Map(attempt.items.map((it) => [it.subject, itemText(it, lang).subject]));
    return [...accuracyBy([attempt], (it) => it.subject).entries()].map(([k, v]) => ({ key: k, name: names.get(k) ?? k, ...v }));
  }, [attempt, lang]);
  const byDifficulty = useMemo(() => [...accuracyBy([attempt], (it) => it.difficulty).entries()], [attempt]);
  const weak = useMemo(
    () => topicPerformance([attempt]).filter((x) => x.seen >= 1 && (x.attempted === 0 || x.accuracy < 60)).sort((a, b) => a.accuracy - b.accuracy),
    [attempt],
  );
  const timed = attempt.items.some((it) => typeof it.time === "number");
  const slowest = useMemo(
    () => attempt.items.map((it, i) => ({ it, i })).filter((x) => (x.it.time ?? 0) > 0).sort((a, b) => (b.it.time ?? 0) - (a.it.time ?? 0)).slice(0, 5),
    [attempt],
  );

  const shown = attempt.items
    .map((it, i) => ({ it, i }))
    .filter(({ it }) => {
      if (filter === "wrong") return it.chosen !== null && it.chosen !== it.answer;
      if (filter === "skipped") return it.chosen === null;
      if (filter === "marked") return it.marked;
      if (filter === "correct") return it.chosen === it.answer;
      return true;
    });

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700">{t.results.result}</p>
          <h1 className="text-2xl font-bold text-slate-900">{attempt.title}</h1>
          <p className="text-sm text-slate-500">{new Date(attempt.finishedAt).toLocaleString(LOCALE_TAG[lang])}</p>
        </div>
        <div className="flex gap-2">
          <Link href={p(`/test/${attempt.testId}`)} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">{t.results.retakeTest}</Link>
          <Link href={p("/results")} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800">{t.results.allAttempts}</Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        <Tile label={t.results.score} value={`${s.score} / ${s.maxScore}`} hint={`+${attempt.marksCorrect} / −${attempt.marksWrong}`} />
        <Tile label={t.results.correct} value={s.correct} tone="emerald" />
        <Tile label={t.results.wrong} value={s.wrong} tone="rose" hint={fmt(t.results.marks, { m: `−${Math.round(s.wrong * attempt.marksWrong * 100) / 100}` })} />
        <Tile label={t.results.skipped} value={s.skipped} />
        <Tile
          label={t.results.accuracy}
          value={pct(s.accuracy)}
          hint={`${fmt(t.results.timeTaken, { t: mins(attempt.durationSec) })}${timed ? ` · ${fmt(t.results.avgTime, { s: Math.round(attempt.durationSec / Math.max(1, s.total)) })}` : ""}`}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="font-semibold">{t.results.bySubject}</h2>
          <table className="mt-3 w-full text-sm">
            <thead className="text-left text-slate-500">
              <tr><th className="py-1 font-medium">{t.results.subject}</th><th className="py-1 font-medium">{t.results.correct}</th><th className="py-1 font-medium">{t.results.wrong}</th><th className="py-1 font-medium">{t.results.of}</th><th className="py-1 font-medium">{t.results.accuracy}</th></tr>
            </thead>
            <tbody>
              {bySubject.map((r) => (
                <tr key={r.key} className="border-t border-slate-100">
                  <td className="py-1.5"><Link href={p(`/subjects/${r.key}`)} className="hover:underline">{r.name}</Link></td>
                  <td className="py-1.5 tabular-nums text-emerald-700">{r.correct}</td>
                  <td className="py-1.5 tabular-nums text-rose-700">{r.attempted - r.correct}</td>
                  <td className="py-1.5 tabular-nums text-slate-600">{r.seen}</td>
                  <td className="py-1.5 tabular-nums">{r.attempted ? pct((r.correct / r.attempted) * 100) : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {byDifficulty.length > 1 && (
            <>
              <h3 className="mt-5 text-sm font-semibold">{t.results.byDifficulty}</h3>
              <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
                {byDifficulty.map(([d, v]) => (
                  <div key={d} className="rounded-lg bg-slate-50 p-2">
                    <div className="text-xs text-slate-500">{(t.common as Record<string, string>)[d] ?? d}</div>
                    <div className="font-semibold tabular-nums">{v.attempted ? pct((v.correct / v.attempted) * 100) : "–"} <span className="text-xs font-normal text-slate-500">({v.correct}/{v.seen})</span></div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">{t.results.revisit}</h2>
            {weak.length ? (
              <ul className="mt-3 space-y-2">
                {weak.slice(0, 8).map((w) => (
                  <li key={w.topic} className="flex items-center justify-between gap-3 text-sm">
                    <Link href={p(`/subjects/${w.subject}/${w.topic}`)} className="font-medium text-slate-800 hover:underline">{lang === "hi" ? w.names.hi : w.names.en}</Link>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="tabular-nums text-slate-500">{w.attempted ? pct(w.accuracy) : t.results.skipped}</span>
                      <Link href={p(`/test/topic-${w.topic}`)} className="text-brand-700 hover:underline">{t.results.practise}</Link>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-600">{t.results.noWeak}</p>
            )}
          </section>
          {slowest.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold">{t.results.slowest}</h2>
              <ul className="mt-2 space-y-1 text-sm">
                {slowest.map(({ it, i }) => (
                  <li key={i} className="flex justify-between gap-2">
                    <a href={`#q-${i}`} className="truncate text-slate-700 hover:underline">Q{i + 1}. {itemText(it, lang).stem}</a>
                    <span className="shrink-0 tabular-nums text-slate-500">{fmt(t.results.seconds, { s: it.time ?? 0 })}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">{t.results.review}</h2>
          <div className="flex flex-wrap gap-1" role="group">
            {(["all", "wrong", "skipped", "marked", "correct"] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-3 py-1 text-sm ${filter === f ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"}`}
              >
                {t.results.filter[f]}
              </button>
            ))}
          </div>
        </div>
        <ol className="mt-4 space-y-4">
          {shown.map(({ it, i }) => {
            const correct = it.chosen === it.answer;
            const tx = itemText(it, lang);
            return (
              <li key={i} id={`q-${i}`} className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-500">Q{i + 1}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">{tx.topic}</span>
                  <span className={`rounded-full px-2 py-0.5 font-medium ${it.chosen === null ? "bg-slate-100 text-slate-600" : correct ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                    {it.chosen === null ? t.results.skipped : correct ? `${t.results.correct} +${attempt.marksCorrect}` : `${t.results.wrong} −${attempt.marksWrong}`}
                  </span>
                  {it.marked && <span className="rounded-full bg-violet-50 px-2 py-0.5 text-violet-800">{t.test.marked}</span>}
                  {typeof it.time === "number" && <span className="text-slate-400">{fmt(t.results.seconds, { s: it.time })}</span>}
                </div>
                <p className="mt-2 font-medium text-slate-900">{tx.stem}</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {tx.options.map((o, j) => (
                    <li key={j} className={`rounded-md px-3 py-1.5 ${j === it.answer ? "bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200" : j === it.chosen ? "bg-rose-50 text-rose-900 ring-1 ring-rose-200" : "text-slate-700"}`}>
                      <span className="mr-1 font-semibold">{String.fromCharCode(65 + j)}.</span>
                      {o}
                      {j === it.answer && <span className="ml-2 text-xs font-semibold">{t.results.correctAnswer}</span>}
                      {j === it.chosen && j !== it.answer && <span className="ml-2 text-xs font-semibold">{t.results.yourAnswer}</span>}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                  <span className="font-semibold">{t.results.explanation} </span>
                  {tx.explanation}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

function Tile({ label, value, hint, tone }: { label: string; value: ReactNode; hint?: string; tone?: "emerald" | "rose" }) {
  const color = tone === "emerald" ? "text-emerald-700" : tone === "rose" ? "text-rose-700" : "text-slate-900";
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="text-sm text-slate-500">{label}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${color}`}>{value}</div>
      {hint && <div className="text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
