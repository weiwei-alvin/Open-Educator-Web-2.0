import { openAccess } from "./access.ts";
import { CONTENT_VERSION } from "./content-version.ts";
import { isCheck, type CheckBlock, type Unit } from "./types.ts";

/**
 * Answers whose block no longer exists in the current content (removed
 * or renamed). Kept, never counted, so a content edit cannot silently
 * erase a teacher's writing; if the block id returns, migrateProgress
 * reattaches them (FIX-26).
 */
export type OrphanedAnswers = {
  choices?: Record<string, string>;
  reflections?: Record<string, string>;
  tries?: Record<string, string[]>;
  revealed?: string[];
};

/** One teacher's place in one unit. Kept in this browser only. */
export type Progress = {
  /**
   * Step being shown, as an index into the current content. Derived
   * from activityId on load; kept in the record only as a fallback for
   * when that activity has been removed, and for readers that have no
   * unit content to resolve ids against (FIX-21 marks).
   */
  step: number;
  /** Furthest step reached; earlier steps can be revisited. Derived like step. */
  reached: number;
  /**
   * Id of the step (activity) being shown. This is the authoritative
   * position (FIX-26): inserting or reordering steps moves the index,
   * never the teacher. Missing in progress saved before FIX-26, which
   * migrateProgress upgrades from the numeric step.
   */
  activityId?: string;
  /** Id of the furthest step reached; authoritative like activityId. */
  reachedActivityId?: string;
  /** Course content version this progress was last saved/migrated against. */
  contentVersion?: string;
  /** Answers for blocks the current content no longer has. See OrphanedAnswers. */
  orphaned?: OrphanedAnswers;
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
  contentVersion: CONTENT_VERSION,
  choices: {},
  reflections: {},
  finished: false,
};

/**
 * Stamps a progress with the activity ids its numeric position names in
 * this unit, and the current content version. The save path runs this
 * so what is stored always carries ids, whichever caller moved the
 * teacher (FIX-26).
 */
export function withActivityIds(progress: Progress, unit: Unit<string>): Progress {
  const last = unit.steps.length - 1;
  if (last < 0) return { ...progress, contentVersion: CONTENT_VERSION };
  const reached = clamp(progress.reached, last);
  const step = clamp(progress.step, reached);
  return {
    ...progress,
    step,
    reached,
    activityId: unit.steps[step].id,
    reachedActivityId: unit.steps[reached].id,
    contentVersion: CONTENT_VERSION,
  };
}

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

/**
 * FIX-15 rubric self-check merged into a practical task's hint: the
 * teacher can still record 做到 / 還沒做到 per task. Stored in choices
 * under `${taskId}:rubric`, like scale/sort item answers, so it saves,
 * backs up and merges with the rest of progress. It never gates leaving
 * the step and is never counted as a score.
 */
export type RubricMark = "done" | "not-yet";
export const rubricKey = (taskId: string): string => `${taskId}:rubric`;

export function rubricMark(progress: Progress, taskId: string): RubricMark | undefined {
  const value = progress.choices[rubricKey(taskId)];
  return value === "done" || value === "not-yet" ? value : undefined;
}

export function withRubricMark(progress: Progress, taskId: string, mark: RubricMark): Progress {
  return { ...progress, choices: { ...progress.choices, [rubricKey(taskId)]: mark } };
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
 * Migrates saved progress of any older shape onto the current content
 * (FIX-26) and validates it:
 *
 * - Position: activityId / reachedActivityId win whenever they still
 *   name a step, so inserting or reordering steps cannot move the
 *   teacher to a different activity. Progress saved before FIX-26 has
 *   only the numeric step/reached; those are read against the current
 *   order once, here, and the result carries the ids from then on. If
 *   an activity was removed, the numeric cache is the fallback.
 * - Answers are keyed by block id. Answers for blocks the current
 *   content no longer has are preserved under `orphaned` — not counted,
 *   not erased — and reattach if the block id returns. Options that no
 *   longer exist on a block that does exist are still dropped, as are
 *   steps beyond the first unanswered one.
 * - The result is stamped with the current contentVersion. Migrating
 *   an already-migrated progress is a no-op (idempotent).
 *
 * With open access on (development period, see access.ts) the step limit
 * and the finished check are lifted: saved position and finished state are
 * kept as recorded, answered or not. Answers are still validated as usual.
 */
export function migrateProgress(saved: unknown, unit: Unit<string>, open: boolean = openAccess): Progress {
  const data: Partial<Progress> =
    saved && typeof saved === "object" && !Array.isArray(saved) ? (saved as Partial<Progress>) : {};
  const orphanIn: OrphanedAnswers =
    data.orphaned && typeof data.orphaned === "object" && !Array.isArray(data.orphaned) ? data.orphaned : {};
  // Orphaned answers reattach when their block exists again; a live
  // answer for the same block wins over the orphaned one.
  const savedChoices = { ...recordOf(orphanIn.choices), ...recordOf(data.choices) };
  const savedReflections = { ...recordOf(orphanIn.reflections), ...recordOf(data.reflections) };
  const savedTries = { ...recordOf(orphanIn.tries), ...recordOf(data.tries) };
  const savedRevealed = [
    ...(Array.isArray(orphanIn.revealed) ? orphanIn.revealed : []),
    ...(Array.isArray(data.revealed) ? data.revealed : []),
  ];

  const progress: Progress = { ...emptyProgress, choices: {}, reflections: {} };
  const blocks = unit.steps.flatMap((step) => step.blocks);
  for (const block of blocks) {
    if (isCheck(block)) {
      const tries = readTries(savedTries[block.id], block);
      if (tries.length === 0) continue;
      progress.tries = { ...progress.tries, [block.id]: tries };
      progress.choices[block.id] = tries[tries.length - 1];
      if (savedRevealed.includes(block.id) && checkState(block, progress).canReveal) {
        progress.revealed = [...(progress.revealed ?? []), block.id];
      }
    } else if (block.type === "choice") {
      const picked = savedChoices[block.id];
      if (block.options.some((option) => option.id === picked)) {
        progress.choices[block.id] = picked as string;
      }
    } else if (block.type === "multi") {
      const picked = String(savedChoices[block.id] ?? "").split(",").filter((id) =>
        block.options.some((option) => option.id === id),
      );
      if (picked.length > 0) progress.choices[block.id] = [...new Set(picked)].join(",");
    } else if (block.type === "scale") {
      for (const group of block.groups) {
        for (const item of group.items) {
          const value = savedChoices[`${block.id}:${item.id}`];
          if (typeof value === "string" && /^[1-9]$/.test(value) && Number(value) <= block.levels.length) {
            progress.choices[`${block.id}:${item.id}`] = value;
          }
        }
      }
    } else if (block.type === "sort") {
      for (const item of block.items) {
        const value = savedChoices[`${block.id}:${item.id}`];
        if (block.categories.some((category) => category.id === value)) {
          progress.choices[`${block.id}:${item.id}`] = value as string;
        }
      }
    } else if (block.type === "annotated-answer" || block.type === "editable-worksheet") {
      const items = block.type === "annotated-answer" ? block.lines : block.fields;
      for (const item of items) {
        const text = savedReflections[`${block.id}:${item.id}`];
        if (typeof text === "string") progress.reflections[`${block.id}:${item.id}`] = text;
      }
    } else if (block.type === "version-task") {
      const picked = savedChoices[block.id];
      if (block.versions.some((version) => version.id === picked)) {
        progress.choices[block.id] = picked as string;
      }
    } else if (block.type === "reflection") {
      const text = savedReflections[block.id];
      if (typeof text === "string") progress.reflections[block.id] = text;
      // The task's rubric self-check (FIX-15) rides in choices; restore
      // it here or migration would silently drop the teacher's mark.
      const mark = savedChoices[rubricKey(block.id)];
      if (mark === "done" || mark === "not-yet") progress.choices[rubricKey(block.id)] = mark;
    }
  }

  // Whatever names a block the current content does not have is kept
  // aside instead of dropped. Scale/sort answers are keyed
  // "block:item", so their block is the part before the colon.
  const known = new Set(blocks.map(({ id }) => id));
  const orphaned: OrphanedAnswers = {};
  for (const [key, value] of Object.entries(savedChoices)) {
    if (typeof value === "string" && !known.has(key) && !known.has(key.split(":")[0])) {
      orphaned.choices = { ...orphaned.choices, [key]: value };
    }
  }
  for (const [key, value] of Object.entries(savedReflections)) {
    if (typeof value === "string" && !known.has(key) && !known.has(key.split(":")[0])) {
      orphaned.reflections = { ...orphaned.reflections, [key]: value };
    }
  }
  for (const [key, value] of Object.entries(savedTries)) {
    if (Array.isArray(value) && value.every((item) => typeof item === "string") && !known.has(key)) {
      orphaned.tries = { ...orphaned.tries, [key]: [...value] };
    }
  }
  const orphanedRevealed = [...new Set(savedRevealed)].filter(
    (id): id is string => typeof id === "string" && !known.has(id),
  );
  if (orphanedRevealed.length > 0) orphaned.revealed = orphanedRevealed;
  if (Object.keys(orphaned).length > 0) progress.orphaned = orphaned;

  const firstPending = unit.steps.findIndex((_, step) => pendingBlock(unit, step, progress));
  const last = unit.steps.length - 1;
  const limit = open || firstPending === -1 ? last : firstPending;
  // The activity id is the position; the numeric index is only the
  // fallback for legacy records and removed activities. Being on a
  // step means having reached it, so reached never trails step.
  const resolve = (activityId: unknown, index: unknown): number => {
    const byId = typeof activityId === "string" ? unit.steps.findIndex(({ id }) => id === activityId) : -1;
    return clamp(byId >= 0 ? byId : index, Math.max(limit, 0));
  };
  progress.step = resolve(data.activityId, data.step);
  progress.reached = Math.max(resolve(data.reachedActivityId, data.reached), progress.step);
  progress.finished = data.finished === true && (open || firstPending === -1);
  if (progress.finished && typeof data.finishedAt === "string" && !Number.isNaN(Date.parse(data.finishedAt))) {
    progress.finishedAt = data.finishedAt;
  }
  if (typeof data.savedAt === "string" && !Number.isNaN(Date.parse(data.savedAt))) progress.savedAt = data.savedAt;
  return withActivityIds(progress, unit);
}

/** Reads saved progress from storage, migrating older shapes (FIX-26). */
export function parseProgress(raw: string | null, unit: Unit<string>, open: boolean = openAccess): Progress {
  let saved: unknown;
  try {
    saved = JSON.parse(raw ?? "null");
  } catch {
    saved = null;
  }
  return migrateProgress(saved, unit, open);
}

function recordOf<T>(value: Record<string, T> | undefined): Record<string, T> {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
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
    return { ...emptyProgress, choices: {}, reflections: {} };
  }
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    return { ...emptyProgress, choices: {}, reflections: {} };
  }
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
  // Position identity and preserved answers travel with the record, so
  // backups and cross-unit gathering lose nothing (FIX-26). Legacy
  // records without them stay legacy here; migrateProgress upgrades
  // them when the unit itself is opened.
  if (typeof saved.activityId === "string" && saved.activityId) progress.activityId = saved.activityId;
  if (typeof saved.reachedActivityId === "string" && saved.reachedActivityId) {
    progress.reachedActivityId = saved.reachedActivityId;
  }
  if (typeof saved.contentVersion === "string" && saved.contentVersion) {
    progress.contentVersion = saved.contentVersion;
  }
  const orphaned = cleanOrphaned(saved.orphaned);
  if (orphaned) progress.orphaned = orphaned;
  return progress;
}

/** Shape-checked orphaned answers, or undefined when there are none. */
function cleanOrphaned(value: unknown): OrphanedAnswers | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const data = value as OrphanedAnswers;
  const strings = (record: unknown): Record<string, string> =>
    record && typeof record === "object" && !Array.isArray(record)
      ? Object.fromEntries(
          Object.entries(record).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
        )
      : {};
  const orphaned: OrphanedAnswers = {};
  const choices = strings(data.choices);
  if (Object.keys(choices).length > 0) orphaned.choices = choices;
  const reflections = strings(data.reflections);
  if (Object.keys(reflections).length > 0) orphaned.reflections = reflections;
  if (data.tries && typeof data.tries === "object" && !Array.isArray(data.tries)) {
    const tries = Object.fromEntries(
      Object.entries(data.tries).filter(
        (entry): entry is [string, string[]] =>
          Array.isArray(entry[1]) && entry[1].every((item) => typeof item === "string"),
      ),
    );
    if (Object.keys(tries).length > 0) orphaned.tries = tries;
  }
  if (Array.isArray(data.revealed)) {
    const revealed = data.revealed.filter((item): item is string => typeof item === "string");
    if (revealed.length > 0) orphaned.revealed = revealed;
  }
  return Object.keys(orphaned).length > 0 ? orphaned : undefined;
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
  const { reached, choices, reflections, orphaned, finished, finishedAt } = storedProgress(raw);
  return {
    id,
    started:
      finished ||
      reached > 0 ||
      Object.keys(choices).length > 0 ||
      Object.keys(reflections).length > 0 ||
      orphaned !== undefined,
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
  const orphaned = cleanOrphaned({
    choices: { ...stored.orphaned?.choices, ...next.orphaned?.choices },
    reflections: { ...stored.orphaned?.reflections, ...next.orphaned?.reflections },
    tries: { ...stored.orphaned?.tries, ...next.orphaned?.tries },
    revealed: [...(stored.orphaned?.revealed ?? []), ...(next.orphaned?.revealed ?? [])],
  });
  const merged: Progress = {
    ...stored,
    ...next,
    choices: { ...stored.choices, ...next.choices },
    reflections: { ...stored.reflections, ...next.reflections },
    tries: { ...stored.tries, ...next.tries },
    revealed: [...new Set([...(stored.revealed ?? []), ...(next.revealed ?? [])])],
  };
  // A save from a page that had not loaded every section yet can carry
  // an answer both live (from storage) and orphaned (from the slim
  // unit it parsed against); the live copy is the one that counts.
  if (orphaned) {
    const live = (record: Record<string, unknown> | undefined, key: string) =>
      record !== undefined && key in record;
    const kept = cleanOrphaned({
      choices: Object.fromEntries(
        Object.entries(orphaned.choices ?? {}).filter(([key]) => !live(merged.choices, key)),
      ),
      reflections: Object.fromEntries(
        Object.entries(orphaned.reflections ?? {}).filter(([key]) => !live(merged.reflections, key)),
      ),
      tries: Object.fromEntries(
        Object.entries(orphaned.tries ?? {}).filter(([key]) => !live(merged.tries, key)),
      ),
      revealed: (orphaned.revealed ?? []).filter((id) => !merged.revealed?.includes(id)),
    });
    if (kept) merged.orphaned = kept;
    else delete merged.orphaned;
  } else {
    delete merged.orphaned;
  }
  return merged;
}
