"use client";

import { useSyncExternalStore } from "react";
import type { Lang, TestQuestion } from "./types";

// Learner state for the MVP, kept in localStorage (no accounts yet).
// Phase 2: the same shapes map 1:1 onto users / user_progress / user_bookmarks / user_notes /
// test_attempts / attempt_answers (see migration 2). A SyncAdapter will push this state on first login.

export interface Bookmark {
  key: string; // e.g. "lesson:slug", "topic:slug", "video:12"
  title: string;
  /** path WITHOUT language prefix, e.g. "/lessons/x" (older entries may still carry /en or /hi) */
  href: string;
  type: "lesson" | "topic" | "video" | "question" | "resource";
  at: number;
}

type QText = { stem: string; options: string[]; explanation: string; topic: string; subject: string };

export interface AttemptItem {
  qid: number;
  answer: number;
  chosen: number | null;
  marked: boolean;
  /** seconds spent on this question */
  time?: number;
  difficulty?: string;
  topic: string;
  subject: string;
  en: QText;
  hi?: QText | null;
  // ── legacy single-language fields (attempts saved before bilingual support) ──
  stem?: string;
  options?: string[];
  explanation?: string;
  topicName?: string;
  subjectName?: string;
}

export interface Attempt {
  id: string;
  testId: string;
  title: string;
  startedAt: number;
  finishedAt: number;
  durationSec: number;
  timeLimitSec: number;
  marksCorrect: number;
  marksWrong: number;
  items: AttemptItem[];
}

/** An in-progress test, saved after every action so it survives refreshes and language switches. */
export interface ActiveTest {
  testId: string;
  title: string;
  questions: TestQuestion[];
  answers: (number | null)[];
  marked: boolean[];
  visited: boolean[];
  times: number[];
  current: number;
  startedAt: number;
  timed: boolean;
  timeLimitSec: number;
  savedAt: number;
}

export interface LearnerState {
  v: 1;
  completed: Record<string, number>; // lesson slug -> timestamp
  last: { slug: string; title: string; at: number } | null;
  bookmarks: Bookmark[];
  notes: Record<string, string>; // lesson slug -> personal note
  attempts: Attempt[]; // newest first
  active: Record<string, ActiveTest>; // testId -> in-progress attempt
}

const KEY = "sscje-civil:v1";
const MAX_ATTEMPTS = 60;
const ACTIVE_TTL_MS = 1000 * 60 * 60 * 24; // drop abandoned attempts after a day
const EMPTY: LearnerState = { v: 1, completed: {}, last: null, bookmarks: [], notes: {}, attempts: [], active: {} };

let cache: LearnerState | null = null;
const listeners = new Set<() => void>();

function read(): LearnerState {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...(JSON.parse(raw) as LearnerState) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: LearnerState) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or disabled: keep the in-memory state for this session.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Returns the learner state. During SSR and the first hydration pass this is the empty state. */
export function useLearner(): LearnerState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** True once the client has hydrated. Use it to avoid flashing "0%" before localStorage loads. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

const update = (fn: (s: LearnerState) => LearnerState) => write(fn(read()));

/** Remove a leading /en or /hi so stored paths work in either language. */
export const stripLang = (href: string) => href.replace(/^\/(en|hi)(?=\/|$)/, "") || "/";

export const learner = {
  setCompleted(slug: string, done: boolean) {
    update((s) => {
      const completed = { ...s.completed };
      if (done) completed[slug] = Date.now();
      else delete completed[slug];
      return { ...s, completed };
    });
  },
  visit(slug: string, title: string) {
    update((s) => ({ ...s, last: { slug, title, at: Date.now() } }));
  },
  toggleBookmark(b: Omit<Bookmark, "at">) {
    update((s) => {
      const exists = s.bookmarks.some((x) => x.key === b.key);
      return {
        ...s,
        bookmarks: exists ? s.bookmarks.filter((x) => x.key !== b.key) : [{ ...b, href: stripLang(b.href), at: Date.now() }, ...s.bookmarks],
      };
    });
  },
  saveNote(slug: string, text: string) {
    update((s) => {
      const notes = { ...s.notes };
      if (text.trim()) notes[slug] = text;
      else delete notes[slug];
      return { ...s, notes };
    });
  },
  saveActive(a: ActiveTest) {
    update((s) => ({ ...s, active: { ...s.active, [a.testId]: { ...a, savedAt: Date.now() } } }));
  },
  getActive(testId: string): ActiveTest | null {
    const a = read().active?.[testId];
    if (!a || Date.now() - a.savedAt > ACTIVE_TTL_MS) return null;
    return a;
  },
  clearActive(testId: string) {
    update((s) => {
      const active = { ...s.active };
      delete active[testId];
      return { ...s, active };
    });
  },
  addAttempt(a: Attempt) {
    update((s) => {
      const active = { ...s.active };
      delete active[a.testId];
      return { ...s, active, attempts: [a, ...s.attempts].slice(0, MAX_ATTEMPTS) };
    });
  },
  deleteAttempt(id: string) {
    update((s) => ({ ...s, attempts: s.attempts.filter((a) => a.id !== id) }));
  },
  exportJson(): string {
    return JSON.stringify(read(), null, 2);
  },
  importJson(text: string) {
    const parsed = JSON.parse(text) as LearnerState;
    if (parsed?.v !== 1) throw new Error("Unrecognised backup file");
    write({ ...EMPTY, ...parsed });
  },
  reset() {
    write(EMPTY);
  },
};

// ─────────────────────────── Language-aware item text ───────────────────────────

/** Question text of an attempt item in the requested language (falls back to English / legacy fields). */
export function itemText(it: AttemptItem, lang: Lang): QText & { fallback: boolean } {
  if (lang === "hi" && it.hi) return { ...it.hi, fallback: false };
  if (it.en) return { ...it.en, fallback: lang === "hi" };
  return {
    stem: it.stem ?? "",
    options: it.options ?? [],
    explanation: it.explanation ?? "",
    topic: it.topicName ?? it.topic,
    subject: it.subjectName ?? it.subject,
    fallback: lang === "hi",
  };
}

// ─────────────────────────── Scoring & analytics ───────────────────────────

export function scoreAttempt(a: Attempt) {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  for (const it of a.items) {
    if (it.chosen === null) skipped++;
    else if (it.chosen === it.answer) correct++;
    else wrong++;
  }
  const score = correct * a.marksCorrect - wrong * a.marksWrong;
  const maxScore = a.items.length * a.marksCorrect;
  const attempted = correct + wrong;
  return {
    correct,
    wrong,
    skipped,
    total: a.items.length,
    score: Math.round(score * 100) / 100,
    maxScore,
    percent: maxScore ? Math.max(0, (score / maxScore) * 100) : 0,
    accuracy: attempted ? (correct / attempted) * 100 : 0,
  };
}

export interface TopicPerformance {
  topic: string;
  subject: string;
  /** names in both languages for display */
  names: { en: string; hi: string; subjectEn: string; subjectHi: string };
  attempted: number;
  correct: number;
  seen: number;
  accuracy: number;
}

/** Aggregates per-topic accuracy over the given attempts. */
export function topicPerformance(attempts: Attempt[]): TopicPerformance[] {
  const map = new Map<string, TopicPerformance>();
  for (const a of attempts) {
    for (const it of a.items) {
      const en = itemText(it, "en");
      const hi = itemText(it, "hi");
      const p = map.get(it.topic) ?? {
        topic: it.topic,
        subject: it.subject,
        names: { en: en.topic, hi: hi.topic, subjectEn: en.subject, subjectHi: hi.subject },
        attempted: 0,
        correct: 0,
        seen: 0,
        accuracy: 0,
      };
      p.seen++;
      if (it.chosen !== null) {
        p.attempted++;
        if (it.chosen === it.answer) p.correct++;
      }
      map.set(it.topic, p);
    }
  }
  return [...map.values()].map((p) => ({ ...p, accuracy: p.attempted ? (p.correct / p.attempted) * 100 : 0 }));
}

/** A topic is weak with ≥3 attempted questions and accuracy below 60%, or when most of it was skipped. */
export function weakTopics(attempts: Attempt[]): TopicPerformance[] {
  return topicPerformance(attempts)
    .filter((p) => (p.attempted >= 3 && p.accuracy < 60) || (p.seen >= 3 && p.attempted / p.seen < 0.4))
    .sort((a, b) => a.accuracy - b.accuracy);
}

/** Accuracy grouped by an arbitrary key (subject, difficulty…). */
export function accuracyBy(attempts: Attempt[], key: (it: AttemptItem) => string | undefined) {
  const map = new Map<string, { attempted: number; correct: number; seen: number }>();
  for (const a of attempts)
    for (const it of a.items) {
      const k = key(it);
      if (!k) continue;
      const r = map.get(k) ?? { attempted: 0, correct: 0, seen: 0 };
      r.seen++;
      if (it.chosen !== null) {
        r.attempted++;
        if (it.chosen === it.answer) r.correct++;
      }
      map.set(k, r);
    }
  return map;
}
