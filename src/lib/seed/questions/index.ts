import type { SeedQuestion } from "../types.ts";
import { questions as baseQuestions } from "./base.ts";
import { baseHindi } from "./base-hi.ts";
import { structuresQuestions } from "./sprint1-structures.ts";
import { geoSurveyQuestions } from "./sprint1-geo-survey.ts";
import { materialsQuestions } from "./sprint1-materials.ts";

// Phase 1 questions get their Hindi from base-hi.ts, matched by position and checked by stem prefix.
if (baseHindi.length !== baseQuestions.length) {
  throw new Error(`Seed error: base-hi.ts has ${baseHindi.length} entries for ${baseQuestions.length} base questions`);
}
const base: SeedQuestion[] = baseQuestions.map((q, i) => {
  const [prefix, stem, options, explanation] = baseHindi[i];
  if (!q.stem.startsWith(prefix)) throw new Error(`Seed error: base-hi.ts entry ${i} ("${prefix}") does not match "${q.stem.slice(0, 40)}"`);
  return { ...q, hi: { stem, options: options ?? q.options, explanation } };
});

// Every question file is listed here. Keys are derived from the English stem, so order doesn't matter.
export const allQuestions: SeedQuestion[] = [...base, ...structuresQuestions, ...geoSurveyQuestions, ...materialsQuestions];
