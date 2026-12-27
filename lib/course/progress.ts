import type { Unit } from "./types.ts";

/** One teacher's place in one unit. Kept in this browser only. */
export type Progress = {
  /** Step being shown. */
  step: number;
  /** Furthest step reached; earlier steps can be revisited. */
  reached: number;
  /** choice block id -> option id */
  choices: Record<string, string>;
  /** reflection block id -> text */
  reflections: Record<string, string>;
  finished: boolean;
  /** When it was finished. Missing in progress saved before this was recorded. */
  finishedAt?: string;
};

export const emptyProgress: Progress = {
  step: 0,
  reached: 0,
  choices: {},
  reflections: {},
  finished: false,
};

export function progressKey(courseId: string, unitId: string): string {
  return `oew:progress:v1:${courseId}:${unitId}`;
}

/** What still has to be done before a step can be left. */
export function pendingBlock(unit: Unit<string>, step: number, progress: Progress) {
  return unit.steps[step].blocks.find(
    (block) =>
      (block.type === "choice" && !progress.choices[block.id]) ||
      (block.type === "reflection" && !progress.reflections[block.id]?.trim()),
  );
}

/**
 * Reads saved progress, dropping anything that no longer fits the course:
 * unknown options, and steps beyond the first unanswered one.
 */
export function parseProgress(raw: string | null, unit: Unit<string>): Progress {
  let saved: Partial<Progress>;
  try {
    saved = JSON.parse(raw ?? "null") ?? {};
  } catch {
    return emptyProgress;
  }
  if (typeof saved !== "object") return emptyProgress;

  const progress: Progress = { ...emptyProgress, choices: {}, reflections: {} };
  for (const block of unit.steps.flatMap((step) => step.blocks)) {
    if (block.type === "choice") {
      const picked = saved.choices?.[block.id];
      if (block.options.some((option) => option.id === picked)) {
        progress.choices[block.id] = picked as string;
      }
    } else if (block.type === "reflection") {
      const text = saved.reflections?.[block.id];
      if (typeof text === "string") progress.reflections[block.id] = text;
    }
  }

  const firstPending = unit.steps.findIndex((_, step) => pendingBlock(unit, step, progress));
  const last = unit.steps.length - 1;
  const limit = firstPending === -1 ? last : firstPending;
  progress.reached = clamp(saved.reached, limit);
  progress.step = clamp(saved.step, progress.reached);
  progress.finished = saved.finished === true && firstPending === -1;
  if (progress.finished && typeof saved.finishedAt === "string" && !Number.isNaN(Date.parse(saved.finishedAt))) {
    progress.finishedAt = saved.finishedAt;
  }
  return progress;
}

function clamp(value: unknown, max: number): number {
  return Number.isInteger(value) ? Math.min(Math.max(value as number, 0), max) : 0;
}
