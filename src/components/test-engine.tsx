"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import { learner, type ActiveTest, type Attempt } from "@/lib/store";
import type { TestDefinition, TestQuestion } from "@/lib/types";
import { ExamTools } from "./exam-tools";

const clock = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

type Phase = "intro" | "loading" | "running" | "error";

export function TestEngine({ def }: { def: TestDefinition }) {
  const router = useRouter();
  const { lang, t, p } = useI18n();
  const [phase, setPhase] = useState<Phase>("intro");
  const [timed, setTimed] = useState(true);
  const [state, setState] = useState<ActiveTest | null>(null);
  const [now, setNow] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumedNotice, setResumedNotice] = useState(false);
  const submittedRef = useRef(false);
  const lastTickRef = useRef(0);

  const scaledTimeSec = (count: number) =>
    count >= def.plannedCount ? def.durationMin * 60 : Math.max(60, Math.round((def.durationMin * 60 * count) / Math.max(1, def.plannedCount)));

  // Resume an unfinished attempt (after a refresh or a language switch).
  useEffect(() => {
    const saved = learner.getActive(def.id);
    if (saved && saved.questions.length) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring a saved attempt from localStorage after hydration
      setState(saved);
      setNow(Date.now());
      lastTickRef.current = Date.now();
      setResumedNotice(true);
      setPhase("running");
    }
  }, [def.id]);

  const persist = useCallback((s: ActiveTest) => {
    setState(s);
    learner.saveActive(s);
  }, []);

  const start = async () => {
    setPhase("loading");
    try {
      const res = await fetch(`/api/tests/${encodeURIComponent(def.id)}`, { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const { questions } = (await res.json()) as { questions: TestQuestion[] };
      const n = questions.length;
      const s: ActiveTest = {
        testId: def.id,
        title: def.title,
        questions,
        answers: Array(n).fill(null),
        marked: Array(n).fill(false),
        visited: questions.map((_, i) => i === 0),
        times: Array(n).fill(0),
        current: 0,
        startedAt: Date.now(),
        timed,
        timeLimitSec: scaledTimeSec(n),
        savedAt: Date.now(),
      };
      submittedRef.current = false;
      lastTickRef.current = Date.now();
      setNow(Date.now());
      persist(s);
      setPhase("running");
    } catch {
      setPhase("error");
    }
  };

  const elapsed = state ? (now - state.startedAt) / 1000 : 0;
  const remaining = state ? state.timeLimitSec - elapsed : 0;

  const submit = useCallback(() => {
    if (!state || submittedRef.current) return;
    submittedRef.current = true;
    const finishedAt = Date.now();
    const attempt: Attempt = {
      id: crypto.randomUUID(),
      testId: def.id,
      title: def.title,
      startedAt: state.startedAt,
      finishedAt,
      durationSec: Math.round((finishedAt - state.startedAt) / 1000),
      timeLimitSec: state.timed ? state.timeLimitSec : 0,
      marksCorrect: def.marksCorrect,
      marksWrong: def.marksWrong,
      items: state.questions.map((q, i) => ({
        qid: q.id,
        answer: q.answer,
        chosen: state.answers[i],
        marked: state.marked[i],
        time: Math.round(state.times[i]),
        difficulty: q.difficulty,
        topic: q.topic_slug,
        subject: q.subject_slug,
        en: q.en,
        hi: q.hi,
      })),
    };
    learner.addAttempt(attempt);
    router.push(p(`/results?attempt=${attempt.id}`));
  }, [def, p, router, state]);

  // Clock tick: also accrues time on the current question and saves every 5 s.
  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => {
      const t0 = Date.now();
      setNow(t0);
      setState((s) => {
        if (!s) return s;
        const dt = (t0 - (lastTickRef.current || t0)) / 1000;
        lastTickRef.current = t0;
        const times = s.times.map((x, j) => (j === s.current ? x + dt : x));
        const next = { ...s, times };
        if (Math.floor(t0 / 1000) % 5 === 0) learner.saveActive(next);
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "running" && state?.timed && remaining <= 0) submit();
  }, [phase, state?.timed, remaining, submit]);

  // Warn before closing the tab mid-test (the attempt is saved anyway).
  useEffect(() => {
    if (phase !== "running") return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!submittedRef.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [phase]);

  const goTo = useCallback(
    (i: number) => {
      if (!state) return;
      persist({ ...state, current: i, visited: state.visited.map((x, j) => (j === i ? true : x)) });
      setPaletteOpen(false);
    },
    [persist, state],
  );

  const choose = useCallback(
    (opt: number | null) => {
      if (!state) return;
      persist({ ...state, answers: state.answers.map((x, j) => (j === state.current ? opt : x)) });
    },
    [persist, state],
  );

  useEffect(() => {
    if (phase !== "running" || !state) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (confirming || tag === "TEXTAREA" || tag === "INPUT") return;
      if (["1", "2", "3", "4"].includes(e.key)) choose(Number(e.key) - 1);
      else if (e.key === "ArrowRight" && state.current < state.questions.length - 1) goTo(state.current + 1);
      else if (e.key === "ArrowLeft" && state.current > 0) goTo(state.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, confirming, state, choose, goTo]);

  const introTime = useMemo(() => Math.max(1, Math.round(scaledTimeSec(def.questionCount) / 60)), [def.questionCount]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "intro" || phase === "loading" || phase === "error") {
    const short = def.questionCount < def.plannedCount;
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">{def.title}</h1>
        <p className="mt-2 text-slate-600">{def.description}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-slate-500">{t.test.questions}</dt><dd className="text-lg font-semibold tabular-nums">{def.questionCount}</dd></div>
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-slate-500">{t.test.time}</dt><dd className="text-lg font-semibold tabular-nums">{introTime} {t.common.min}</dd></div>
          <div className="rounded-lg bg-emerald-50 p-3"><dt className="text-emerald-700">{t.test.correct}</dt><dd className="text-lg font-semibold text-emerald-800">+{def.marksCorrect}</dd></div>
          <div className="rounded-lg bg-rose-50 p-3"><dt className="text-rose-700">{t.test.wrong}</dt><dd className="text-lg font-semibold text-rose-800">−{def.marksWrong}</dd></div>
        </dl>
        {short && <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{fmt(t.test.partial, { planned: def.plannedCount, n: def.questionCount })}</p>}
        <ul className="mt-5 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>{fmt(t.test.rule1, { m: def.marksWrong })}</li>
          <li>{t.test.rule2}</li>
          <li>{t.test.rule3}</li>
          <li>{t.test.rule4}</li>
          <li>{t.test.rule5}</li>
        </ul>
        <label className="mt-5 flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" className="h-4 w-4 accent-brand-700" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
          {t.test.timed}
        </label>
        {phase === "error" && <p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-800">{t.test.loadError}</p>}
        <button
          type="button"
          onClick={start}
          disabled={def.questionCount === 0 || phase === "loading"}
          className="mt-6 w-full rounded-lg bg-brand-700 px-4 py-3 font-semibold text-white hover:bg-brand-800 disabled:opacity-50"
        >
          {phase === "loading" ? t.test.loadingQs : t.test.start}
        </button>
      </div>
    );
  }

  if (!state) return null;
  const q = state.questions[state.current];
  const text = lang === "hi" && q.hi ? q.hi : q.en;
  const hiMissing = lang === "hi" && !q.hi;
  const answeredCount = state.answers.filter((a) => a !== null).length;
  const markedCount = state.marked.filter(Boolean).length;
  const statusClass = (i: number) => {
    const ans = state.answers[i] !== null;
    if (state.marked[i]) return ans ? "bg-violet-600 text-white ring-2 ring-emerald-400" : "bg-violet-600 text-white";
    if (ans) return "bg-emerald-600 text-white";
    if (state.visited[i]) return "bg-rose-500 text-white";
    return "bg-slate-100 text-slate-700";
  };
  const lowTime = state.timed && remaining < 60;
  const n = state.questions.length;

  const palette = (
    <div>
      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
        {state.questions.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${fmt(t.test.questionOf, { i: i + 1, n })}${state.answers[i] !== null ? `, ${t.test.answered}` : ""}${state.marked[i] ? `, ${t.test.marked}` : ""}`}
            aria-current={i === state.current ? "step" : undefined}
            className={`h-9 rounded-md text-sm font-semibold tabular-nums ${statusClass(i)} ${i === state.current ? "outline-2 outline-offset-2 outline-slate-900" : ""}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600">
        <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-emerald-600" /> {t.test.answered}</li>
        <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-rose-500" /> {t.test.notAnswered}</li>
        <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-violet-600" /> {t.test.marked}</li>
        <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-slate-200" /> {t.test.notVisited}</li>
      </ul>
    </div>
  );

  return (
    <div>
      <div className="sticky top-14 z-30 -mx-4 mb-4 flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900">{def.title}</p>
          <p className="text-xs text-slate-500">{fmt(t.test.answeredMarked, { a: answeredCount, n, m: markedCount })}</p>
        </div>
        <ExamTools />
        <div className={`rounded-lg px-3 py-1.5 font-mono text-sm font-semibold tabular-nums ${lowTime ? "bg-rose-100 text-rose-800" : "bg-slate-100 text-slate-800"}`} role="timer" aria-live={lowTime ? "assertive" : "off"}>
          {state.timed ? clock(remaining) : `⏱ ${clock(elapsed)}`}
        </div>
        <button type="button" onClick={() => setPaletteOpen((o) => !o)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium lg:hidden" aria-expanded={paletteOpen}>
          {t.test.paletteBtn}
        </button>
        <button type="button" onClick={() => setConfirming(true)} className="rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-800">
          {t.test.submit}
        </button>
      </div>

      {resumedNotice && (
        <p role="status" className="mb-4 rounded-lg bg-sky-50 p-3 text-sm text-sky-900">
          {t.test.resumed}{" "}
          <button
            type="button"
            className="ml-2 underline"
            onClick={() => {
              if (window.confirm(t.test.discardConfirm)) {
                learner.clearActive(def.id);
                setState(null);
                setResumedNotice(false);
                setPhase("intro");
              }
            }}
          >
            {t.test.discard}
          </button>
        </p>
      )}

      {paletteOpen && <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 lg:hidden">{palette}</div>}

      <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
        <section aria-labelledby="q-heading" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-brand-50 px-2 py-0.5 font-medium text-brand-800">{text.subject}</span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">{text.topic}</span>
          </div>
          <h2 id="q-heading" className="text-sm font-semibold text-slate-500">{fmt(t.test.questionOf, { i: state.current + 1, n })}</h2>
          {hiMissing && <p className="mt-2 rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">{t.test.hiMissing}</p>}
          <p className="mt-2 whitespace-pre-line text-base font-medium leading-relaxed text-slate-900" lang={hiMissing ? "en" : lang}>{text.stem}</p>

          <fieldset className="mt-5 space-y-2">
            <legend className="sr-only">{t.test.options}</legend>
            {text.options.map((opt, i) => {
              const checked = state.answers[state.current] === i;
              return (
                <label key={i} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${checked ? "border-brand-600 bg-brand-50" : "border-slate-200 hover:bg-slate-50"}`}>
                  <input type="radio" name={`q-${state.current}`} className="mt-1 h-4 w-4 accent-brand-700" checked={checked} onChange={() => choose(i)} />
                  <span className="text-sm text-slate-800">
                    <span className="mr-1 font-semibold text-slate-500">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </span>
                </label>
              );
            })}
          </fieldset>

          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={() => goTo(state.current - 1)} disabled={state.current === 0} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:opacity-40">{t.test.prev}</button>
            <button type="button" onClick={() => choose(null)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">{t.test.clear}</button>
            <button
              type="button"
              onClick={() => {
                const marked = state.marked.map((x, j) => (j === state.current ? !x : x));
                const nextI = Math.min(state.current + 1, n - 1);
                persist({ ...state, marked, current: nextI, visited: state.visited.map((x, j) => (j === nextI ? true : x)) });
              }}
              className="rounded-lg border border-violet-300 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-800"
            >
              {state.marked[state.current] ? t.test.unmark : t.test.mark}
            </button>
            <button
              type="button"
              onClick={() => (state.current < n - 1 ? goTo(state.current + 1) : setConfirming(true))}
              className="ml-auto rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
            >
              {state.current < n - 1 ? t.test.saveNext : t.test.finish}
            </button>
          </div>
        </section>

        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">{t.test.palette}</h2>
            {palette}
          </div>
        </aside>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <h2 id="confirm-title" className="text-lg font-semibold">{t.test.submitTitle}</h2>
            <ul className="mt-3 space-y-1 text-sm text-slate-700">
              <li>{t.test.answered}: <strong>{answeredCount}</strong></li>
              <li>{t.test.notAnswered}: <strong>{n - answeredCount}</strong></li>
              <li>{t.test.marked}: <strong>{markedCount}</strong></li>
            </ul>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" autoFocus onClick={() => setConfirming(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium">{t.test.keepGoing}</button>
              <button type="button" onClick={submit} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">{t.test.submit}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
