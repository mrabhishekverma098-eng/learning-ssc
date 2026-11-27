import type { SeedQuestion } from "../types.ts";

export type Opts = [string, string, string, string];
const D = { b: "beginner", i: "intermediate", a: "advanced" } as const;

/**
 * Bilingual original question. Pass `null` for the Hindi options when they are
 * language-neutral (numbers, formulas), and the English options are reused.
 * Every question built here is source "original": these are NOT previous-year papers.
 */
export function bq(
  topic: string,
  d: keyof typeof D,
  kind: SeedQuestion["kind"],
  stem: string,
  options: Opts,
  answer: 0 | 1 | 2 | 3,
  explanation: string,
  hiStem: string,
  hiOptions: Opts | null,
  hiExplanation: string,
): SeedQuestion {
  return {
    topic,
    difficulty: D[d],
    kind,
    stem,
    options,
    answer,
    explanation,
    source: "original",
    hi: { stem: hiStem, options: hiOptions ?? options, explanation: hiExplanation },
  };
}
