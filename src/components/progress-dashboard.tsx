"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import { accuracyBy, learner, scoreAttempt, stripLang, topicPerformance, useHydrated, useLearner, weakTopics } from "@/lib/store";
import { ProgressBar } from "./progress-widgets";

export interface SubjectLessons {
  slug: string;
  name: string;
  section: string;
  lessons: { slug: string; title: string }[];
}

export function ProgressDashboard({ subjects, nextFallback }: { subjects: SubjectLessons[]; nextFallback: { slug: string; title: string } | null }) {
  const { lang, t, p } = useI18n();
  const state = useLearner();
  const hydrated = useHydrated();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  if (!hydrated) return <p className="text-slate-500">{t.progress.loading}</p>;

  const allLessons = subjects.flatMap((s) => s.lessons);
  const done = allLessons.filter((l) => state.completed[l.slug]).length;
  const overall = allLessons.length ? (done / allLessons.length) * 100 : 0;
  const next = allLessons.find((l) => !state.completed[l.slug]) ?? nextFallback;
  const weak = weakTopics(state.attempts);
  const perf = topicPerformance(state.attempts);
  const totalQs = perf.reduce((s, x) => s + x.attempted, 0);
  const totalCorrect = perf.reduce((s, x) => s + x.correct, 0);
  const recent = state.attempts.slice(0, 8).reverse();
  const subjectAcc = accuracyBy(state.attempts, (it) => it.subject);
  const subjectName = (slug: string) => subjects.find((s) => s.slug === slug)?.name ?? slug;

  return (
    <div className="space-y-8">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-sm text-slate-500">{t.progress.overall}</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">{Math.round(overall)}%</div>
          <div className="mt-2"><ProgressBar value={overall} label={t.progress.overall} /></div>
          <div className="mt-1 text-xs text-slate-500">{fmt(t.progress.lessonsOf, { d: done, n: allLessons.length })}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><div className="text-sm text-slate-500">{t.progress.testsTaken}</div><div className="mt-1 text-2xl font-bold tabular-nums">{state.attempts.length}</div></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><div className="text-sm text-slate-500">{t.progress.attempted}</div><div className="mt-1 text-2xl font-bold tabular-nums">{totalQs}</div></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><div className="text-sm text-slate-500">{t.progress.accuracy}</div><div className="mt-1 text-2xl font-bold tabular-nums">{totalQs ? Math.round((totalCorrect / totalQs) * 100) : 0}%</div></div>
      </div>

      {next && (
        <div className="rounded-xl border border-brand-200 bg-brand-50 p-5">
          <p className="text-sm font-medium text-brand-800">{t.progress.next}</p>
          <Link href={p(`/lessons/${next.slug}`)} className="mt-1 block text-lg font-semibold text-slate-900 hover:underline">{next.title} →</Link>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">{t.progress.bySubject}</h2>
          <ul className="mt-4 space-y-3">
            {subjects.filter((s) => s.lessons.length).map((s) => {
              const d = s.lessons.filter((l) => state.completed[l.slug]).length;
              return (
                <li key={s.slug}>
                  <div className="mb-1 flex justify-between text-sm">
                    <Link href={p(`/subjects/${s.slug}`)} className="font-medium text-slate-800 hover:underline">{s.name}</Link>
                    <span className="tabular-nums text-slate-500">{d}/{s.lessons.length}</span>
                  </div>
                  <ProgressBar value={(d / s.lessons.length) * 100} label={s.name} />
                </li>
              );
            })}
          </ul>
        </section>

        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">{t.progress.weak}</h2>
            {weak.length ? (
              <ul className="mt-3 space-y-2 text-sm">
                {weak.slice(0, 10).map((w) => (
                  <li key={w.topic} className="flex items-center justify-between gap-2">
                    <Link href={p(`/subjects/${w.subject}/${w.topic}`)} className="font-medium hover:underline">{lang === "hi" ? w.names.hi : w.names.en}</Link>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="tabular-nums text-rose-700">{Math.round(w.accuracy)}%</span>
                      <Link href={p(`/test/topic-${w.topic}`)} className="text-brand-700 hover:underline">{t.results.practise}</Link>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-600">{state.attempts.length ? t.progress.weakNone : t.progress.weakEmpty}</p>
            )}
          </section>

          {subjectAcc.size > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold">{t.progress.subjectAccuracy}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {[...subjectAcc.entries()].sort((a, b) => a[1].correct / Math.max(1, a[1].attempted) - b[1].correct / Math.max(1, b[1].attempted)).map(([slug, r]) => {
                  const acc = r.attempted ? (r.correct / r.attempted) * 100 : 0;
                  return (
                    <li key={slug}>
                      <div className="mb-1 flex justify-between"><span>{subjectName(slug)}</span><span className="tabular-nums text-slate-500">{Math.round(acc)}% · {r.correct}/{r.attempted}</span></div>
                      <ProgressBar value={acc} label={subjectName(slug)} />
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">{t.progress.recent}</h2>
            {recent.length ? (
              <div className="mt-4 flex h-32 items-end gap-2" role="img" aria-label={t.progress.chart}>
                {recent.map((a) => {
                  const s = scoreAttempt(a);
                  return (
                    <Link key={a.id} href={p(`/results?attempt=${a.id}`)} className="group flex flex-1 flex-col items-center gap-1" title={`${a.title}: ${Math.round(s.percent)}%`}>
                      <span className="text-[10px] tabular-nums text-slate-500">{Math.round(s.percent)}%</span>
                      <span className="w-full rounded-t bg-brand-500 group-hover:bg-brand-700" style={{ height: `${Math.max(4, s.percent)}%` }} />
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600">{t.progress.noTests}</p>
            )}
            <Link href={p("/results")} className="mt-3 inline-block text-sm text-brand-700 hover:underline">{t.progress.history}</Link>
          </section>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold">{t.progress.data}</h2>
        <p className="mt-1 text-sm text-slate-600">{t.progress.dataText}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              const blob = new Blob([learner.exportJson()], { type: "application/json" });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(blob);
              a.download = "ssc-je-progress.json";
              a.click();
              URL.revokeObjectURL(a.href);
            }}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
          >
            {t.progress.export}
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-50">{t.progress.import}</button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                learner.importJson(await f.text());
                setMsg(t.progress.imported);
              } catch {
                setMsg(t.progress.badFile);
              }
            }}
          />
          <button type="button" onClick={() => window.confirm(t.progress.resetConfirm) && learner.reset()} className="rounded-lg border border-rose-300 px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-50">{t.progress.reset}</button>
          <span role="status" className="self-center text-sm text-slate-600">{msg}</span>
        </div>
      </section>
    </div>
  );
}

export function BookmarksList() {
  const { t, p } = useI18n();
  const { bookmarks, notes } = useLearner();
  const hydrated = useHydrated();
  if (!hydrated) return <p className="text-slate-500">{t.common.loading}</p>;
  const noteEntries = Object.entries(notes);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section>
        <h2 className="mb-3 text-lg font-semibold">{t.bookmarks.bookmarks}</h2>
        {bookmarks.length ? (
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {bookmarks.map((b) => (
              <li key={b.key} className="flex items-center gap-3 p-3">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize text-slate-600">{b.type}</span>
                <Link href={p(stripLang(b.href))} className="flex-1 font-medium text-slate-900 hover:underline">{b.title}</Link>
                <button type="button" onClick={() => learner.toggleBookmark(b)} className="text-sm text-slate-400 hover:text-rose-700" aria-label={`${t.bookmarks.remove}: ${b.title}`}>{t.bookmarks.remove}</button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-600">{t.bookmarks.none}</p>
        )}
      </section>
      <section>
        <h2 className="mb-3 text-lg font-semibold">{t.bookmarks.notes}</h2>
        {noteEntries.length ? (
          <ul className="space-y-3">
            {noteEntries.map(([slug, text]) => (
              <li key={slug} className="rounded-xl border border-slate-200 bg-white p-4">
                <Link href={p(`/lessons/${slug}`)} className="text-sm font-semibold text-brand-800 hover:underline">{slug.replace(/-/g, " ")}</Link>
                <p className="mt-1 whitespace-pre-line text-sm text-slate-700">{text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-600">{t.bookmarks.notesNone}</p>
        )}
      </section>
    </div>
  );
}
