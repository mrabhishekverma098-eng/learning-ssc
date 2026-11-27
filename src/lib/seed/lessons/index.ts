import type { SeedLesson } from "../types.ts";
import { civilLessonsA } from "./civil-a.ts";
import { civilLessonsB } from "./civil-b.ts";
import { existingOverlays } from "./overlays.ts";
import { paper1Lessons } from "./paper1.ts";
import { solidMechanicsLessons } from "./solid-mechanics.ts";
import { soilLessons } from "./soil-mechanics.ts";
import { concreteLessons } from "./concrete-structures.ts";
import { surveyingLessons } from "./surveying.ts";
import { materialsLessons } from "./construction-materials.ts";

// Every lesson file is listed here. Overlays add Hindi and the newer lesson sections
// (intro, objectives, applications, tips, summary…) to lessons written before Phase 2.
const base: SeedLesson[] = [...paper1Lessons, ...civilLessonsA, ...civilLessonsB, ...solidMechanicsLessons, ...soilLessons, ...concreteLessons, ...surveyingLessons, ...materialsLessons];

export const allLessons: SeedLesson[] = base.map((l) => {
  const o = existingOverlays[l.slug];
  return o ? { ...l, ...o, hi: o.hi ?? l.hi } : l;
});
