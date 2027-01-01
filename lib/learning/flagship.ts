/**
 * The flagship backward-design course in My Learning and the portfolio
 * (FIX-19). Since D-23 the module/capstone rules live in the multi-course
 * engine (lib/learning/engine.ts, courseModules); this file only binds
 * them to the flagship course and its ten capstone pieces, so existing
 * callers keep their shape. Nothing here is stored.
 */
import { buildCapstone } from "../course/capstone.ts";
import type { Progress } from "../course/progress.ts";
import type { Course } from "../course/types.ts";
import { courseModules, type CourseEntry, type CourseModules } from "./engine.ts";

export type { ModuleState, ModuleStatus } from "./engine.ts";

/** The flagship course as an engine entry: a modules course with capstone works. */
export const flagshipEntry = (course: Course<string>, progress: Record<string, Progress>): CourseEntry => ({
  course,
  progress,
  kind: "modules",
  works: buildCapstone,
});

export type Flagship = CourseModules;

export function flagshipState(course: Course<string>, progress: Record<string, Progress>): Flagship {
  return courseModules(flagshipEntry(course, progress));
}
