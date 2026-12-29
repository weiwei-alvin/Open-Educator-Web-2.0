import { openAccess } from "./access.ts";
import { isCheck, type CheckBlock, type Unit } from "./types.ts";

/** One teacher's place in one unit. Kept in this browser only. */
export type Progress = {
  /** Step being shown. */
  step: number;
  /** Furthest step reached; earlier steps can be revisited. */
  reached: number;
  /** choice block id -> option id. For a check question, the latest answer handed in. */
  choices: Record<string, string>;
  /** reflection block id -> text */
  reflections: Record<string, string>;
  /** check question id -> every answer handed in, in order */
  tries?: Record<string, string[]>;
  /** Check questions whose explanation was opened before the right answer. */
  revealed?: string[];
  finished: boolean;
  /** When it was finished. Missing in progress saved before this was recorded. */
  finishedAt?: string;
  /** When the teacher last did something in the unit. Missing in progress saved before this was recorded. */
  savedAt?: string;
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

/** After this many wrong answers the tutor offers the explanation. */
export const TRIES_BEFORE_REVEAL = 2;

export type CheckState = { tries: string[]; solved: boolean; revealed: boolean; canReveal: boolean };

export function checkState(block: CheckBlock<string>, progress: Progress): CheckState {
  const tries = progress.tries?.[block.id] ?? [];
  const solved = tries.at(-1) === block.answer;
  const revealed = !solved && (progress.revealed ?? []).includes(block.id);
  return { tries, solved, revealed, canReveal: !solved && !revealed && tries.length >= TRIES_BEFORE_REVEAL };
}

/** Hands in an answer. Unchanged once the question is over, or for an answer already tried. */
export function tryAnswer(progress: Progress, block: CheckBlock<string>, option: string): Progress {
  const { tries, solved, revealed } = checkState(block, progress);
  if (solved || revealed || tries.includes(option)) return progress;
  return {
    ...progress,
    choices: { ...progress.choices, [block.id]: option },
    tries: { ...progress.tries, [block.id]: [...tries, option] },
  };
}

/** Opens the explanation. Does not count as answering, so the concept is not counted as understood. */
export function revealAnswer(progress: Progress, block: CheckBlock<string>): Progress {
  if (!checkState(block, progress).canReveal) return progress;
  return { ...progress, revealed: [...(progress.revealed ?? []), block.id] };
}

/** `first`: right at once. `hinted`: right after hints. `shown`: opened the explanation. null: not done yet. */
export type ConceptMark = { id: string; concept: string; result: "first" | "hinted" | "shown" | null };

/** SPEC §5.3 knowledge progress: one mark for each check question in a unit. */
export function conceptMarks(unit: Unit<string>, progress: Progress): ConceptMark[] {
  return unit.steps.flatMap(({ blocks }) => blocks.filter(isCheck)).map((block) => {
    const { tries, solved, revealed } = checkState(block, progress);
    return { id: block.id, concept: block.concept, result: solved ? (tries.length === 1 ? "first" : "hinted") : revealed ? "shown" : null };
  });
}

/** Concepts the teacher answered correctly, with or without hints. */
export const understood = (marks: ConceptMark[]): number =>
  marks.filter(({ result }) => result === "first" || result === "hinted").length;

/** What still has to be done before a step can be left. */
export function pendingBlock(unit: Unit<string>, step: number, progress: Progress) {
  return unit.steps[step].blocks.find(
    (block) => {
      if (isCheck(block)) {
        const { solved, revealed } = checkState(block, progress);
        return !solved && !revealed;
      }
      if (block.type === "scale") {
        return block.groups.some((group) => group.items.some((item) => !progress.choices[`${block.id}:${item.id}`]));
      }
      if (block.type === "sort") {
        return block.items.some((item) => !progress.choices[`${block.id}:${item.id}`]);
      }
      return (
        ((block.type === "choice" || block.type === "multi") && !progress.choices[block.id]) ||
        (block.type === "reflection" && !progress.reflections[block.id]?.trim())
      );
    },
  );
}

/**
 * The block that stops the teacher leaving a step, if any. This is the
 * single gating decision for "next", "finish" and so the next-module link:
 * with open access on (development period, see access.ts) nothing blocks,
 * answered or not; answers are still recorded as usual. With the flag off
 * the original gating returns unchanged.
 */
export function blockingBlock(unit: Unit<string>, step: number, progress: Progress, open: boolean = openAccess) {
  return open ? undefined : pendingBlock(unit, step, progress);
}

/**
 * Reads saved progress, dropping anything that no longer fits the course:
 * unknown options, and steps beyond the first unanswered one.
 *
 * With open access on (development period, see access.ts) the step limit
 * and the finished check are lifted: saved position and finished state are
 * kept as recorded, answered or not. Answers are still validated as usual.
 */
export function parseProgress(raw: string | null, unit: Unit<string>, open: boolean = openAccess): Progress {
  let saved: Partial<Progress>;
  try {
    saved = JSON.parse(raw ?? "null") ?? {};
  } catch {
    return emptyProgress;
  }
  if (typeof saved !== "object") return emptyProgress;

  const progress: Progress = { ...emptyProgress, choices: {}, reflections: {} };
  for (const block of unit.steps.flatMap((step) => step.blocks)) {
    if (isCheck(block)) {
      const tries = readTries(saved.tries?.[block.id], block);
      if (tries.length === 0) continue;
      progress.tries = { ...progress.tries, [block.id]: tries };
      progress.choices[block.id] = tries[tries.length - 1];
      const opened = Array.isArray(saved.revealed) && saved.revealed.includes(block.id);
      if (opened && checkState(block, progress).canReveal) {
        progress.revealed = [...(progress.revealed ?? []), block.id];
      }
    } else if (block.type === "choice") {
      const picked = saved.choices?.[block.id];
      if (block.options.some((option) => option.id === picked)) {
        progress.choices[block.id] = picked as string;
      }
    } else if (block.type === "multi") {
      const picked = String(saved.choices?.[block.id] ?? "").split(",").filter((id) =>
        block.options.some((option) => option.id === id),
      );
      if (picked.length > 0) progress.choices[block.id] = [...new Set(picked)].join(",");
    } else if (block.type === "scale") {
      for (const group of block.groups) {
        for (const item of group.items) {
          const value = saved.choices?.[`${block.id}:${item.id}`];
          if (typeof value === "string" && /^[1-9]$/.test(value) && Number(value) <= block.levels.length) {
            progress.choices[`${block.id}:${item.id}`] = value;
          }
        }
      }
    } else if (block.type === "sort") {
      for (const item of block.items) {
        const value = saved.choices?.[`${block.id}:${item.id}`];
        if (block.categories.some((category) => category.id === value)) {
          progress.choices[`${block.id}:${item.id}`] = value as string;
        }
      }
    } else if (block.type === "reflection") {
      const text = saved.reflections?.[block.id];
      if (typeof text === "string") progress.reflections[block.id] = text;
    }
  }

  const firstPending = unit.steps.findIndex((_, step) => pendingBlock(unit, step, progress));
  const last = unit.steps.length - 1;
  const limit = open || firstPending === -1 ? last : firstPending;
  progress.reached = clamp(saved.reached, limit);
  progress.step = clamp(saved.step, progress.reached);
  progress.finished = saved.finished === true && (open || firstPending === -1);
  if (progress.finished && typeof saved.finishedAt === "string" && !Number.isNaN(Date.parse(saved.finishedAt))) {
    progress.finishedAt = saved.finishedAt;
  }
  if (typeof saved.savedAt === "string" && !Number.isNaN(Date.parse(saved.savedAt))) progress.savedAt = saved.savedAt;
  return progress;
}

/** Known options, once each, and nothing after the right one. */
function readTries(data: unknown, block: CheckBlock<string>): string[] {
  if (!Array.isArray(data)) return [];
  const known = block.options.map(({ id }) => id);
  const tries = [...new Set(data)].filter((id): id is string => known.includes(id));
  const right = tries.indexOf(block.answer);
  return right === -1 ? tries : tries.slice(0, right + 1);
}

function clamp(value: unknown, max: number): number {
  return Number.isInteger(value) ? Math.min(Math.max(value as number, 0), max) : 0;
}

/**
 * Saved progress as stored, with only shape checks. For gathering a
 * teacher's writing across units (the capstone) and for backups, where the
 * full content of every other unit must not be shipped to the browser just
 * to validate answers against it (FIX-21). Answer validation against the
 * course still happens in parseProgress when that unit itself is opened.
 */
export function storedProgress(raw: string | null): Progress {
  let saved: Partial<Progress>;
  try {
    saved = JSON.parse(raw ?? "null") ?? {};
  } catch {
    return emptyProgress;
  }
  if (typeof saved !== "object") return emptyProgress;
  const strings = (value: unknown): Record<string, string> =>
    value && typeof value === "object"
      ? Object.fromEntries(
          Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
        )
      : {};
  const progress: Progress = {
    step: Number.isInteger(saved.step) && (saved.step as number) >= 0 ? (saved.step as number) : 0,
    reached: Number.isInteger(saved.reached) && (saved.reached as number) >= 0 ? (saved.reached as number) : 0,
    choices: strings(saved.choices),
    reflections: strings(saved.reflections),
    finished: saved.finished === true,
  };
  if (saved.tries && typeof saved.tries === "object") {
    progress.tries = Object.fromEntries(
      Object.entries(saved.tries).filter(
        (entry): entry is [string, string[]] =>
          Array.isArray(entry[1]) && entry[1].every((item) => typeof item === "string"),
      ),
    );
  }
  if (Array.isArray(saved.revealed)) {
    progress.revealed = saved.revealed.filter((item): item is string => typeof item === "string");
  }
  if (typeof saved.finishedAt === "string" && !Number.isNaN(Date.parse(saved.finishedAt))) {
    progress.finishedAt = saved.finishedAt;
  }
  if (typeof saved.savedAt === "string" && !Number.isNaN(Date.parse(saved.savedAt))) {
    progress.savedAt = saved.savedAt;
  }
  return progress;
}

/**
 * Whether a unit was started or finished, read from its saved progress
 * alone. This is what other units' pages need; shipping every unit's full
 * content to compute it made each module page carry the whole course
 * (FIX-21). The finished flag is trusted here; opening the unit itself
 * still re-validates answers through parseProgress.
 */
export function progressMark(
  id: string,
  raw: string | null,
): { id: string; started: boolean; finished: boolean; finishedAt?: string } {
  const { reached, choices, finished, finishedAt } = storedProgress(raw);
  return {
    id,
    started: finished || reached > 0 || Object.keys(choices).length > 0,
    finished,
    ...(finished && finishedAt ? { finishedAt } : {}),
  };
}

/**
 * Merges a save into what is already stored, keeping answers for steps
 * that are not loaded on this page yet. Module pages send only the first
 * section up front and load the rest on demand (FIX-21); without this, an
 * answer given before the rest arrives would erase earlier sections'
 * answers when saved. The new save wins wherever both have a value;
 * clearing a unit still goes through an explicit delete, not a save.
 */
export function mergeProgress(stored: Progress, next: Progress): Progress {
  return {
    ...stored,
    ...next,
    choices: { ...stored.choices, ...next.choices },
    reflections: { ...stored.reflections, ...next.reflections },
    tries: { ...stored.tries, ...next.tries },
    revealed: [...new Set([...(stored.revealed ?? []), ...(next.revealed ?? [])])],
  };
}
