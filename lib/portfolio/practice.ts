/** After the plan: taking it into the classroom, reporting back, reflecting (SPEC §5.2, §7). */
import { isDate, isObject, text } from "./read.ts";
import type { MicroCourseRecord, Portfolio } from "./record.ts";

export const countNames = ["students", "attempted", "correct"] as const;
export const reportNames = ["taught_on", "followed", ...countNames, "evidence", "compared"] as const;
export const reflectionNames = ["happened", "surprised", "change"] as const;
export type PracticeField = (typeof reportNames)[number] | (typeof reflectionNames)[number];
export type PracticeFields = Partial<Record<PracticeField, string>>;

export const followedOptions = ["as-planned", "adjusted"] as const;
export const comparedOptions = ["close", "partly", "different"] as const;

export type Part = {
  /** Saved while typing. */
  draft: PracticeFields;
  /** What the teacher handed in, and when. */
  saved: { saved_at: string; fields: PracticeFields } | null;
};
export type PartName = "report" | "reflection";

export type Practice = {
  started_at: string;
  /** The day the teacher plans to try it, YYYY-MM-DD. */
  lesson_on: string;
  report: Part;
  reflection: Part;
};

/** When the units open at that time were finished. Units opened later are not added to it. */
export type ContentDone = { at: string; units: string[] };

export type UnitMark = { id: string; started: boolean; finished: boolean; finishedAt?: string };

/** SPEC §5.2, up to where Phase 0 goes. */
export const courseStates = [
  "not-started",
  "learning",
  "content-done",
  "plan-done",
  "waiting",
  "reported",
  "reflected",
] as const;
export type CourseState = (typeof courseStates)[number];

/**
 * The units this record needs. A micro-course is one unit (SPEC §5.6), so a teacher who came
 * through it needs that one only (ruled 2026-12-27); everyone else needs every open unit.
 */
export function neededUnits<U extends { id: string }>(record: MicroCourseRecord | undefined, units: U[]): U[] {
  if (!record?.hypotheses.length) return units;
  const own = units.filter(({ id }) => record.micro_course.endsWith(`/${id}`));
  return own.length > 0 ? own : units;
}

/** Worked out from what is saved, never stored, so a state cannot be set by hand. */
export function courseState(record: MicroCourseRecord | undefined, units: UnitMark[]): CourseState {
  if (record?.practice?.reflection.saved) return "reflected";
  if (record?.practice?.report.saved) return "reported";
  if (record?.practice) return "waiting";
  if (record?.content_done || allFinished(neededUnits(record, units))) return record?.plan ? "plan-done" : "content-done";
  return record || units.some(({ started, finished }) => started || finished) ? "learning" : "not-started";
}

const allFinished = (units: UnitMark[]) => units.length > 0 && units.every(({ finished }) => finished);

/** Notes that the content is done, once. Later units or a restarted unit do not undo it. */
export function noteContentDone(record: MicroCourseRecord, open: UnitMark[], now: Date): MicroCourseRecord {
  const units = neededUnits(record, open);
  if (record.content_done || !allFinished(units)) return record;
  const times = units.map(({ finishedAt }) => finishedAt ?? now.toISOString());
  return { ...record, content_done: { at: times.reduce((a, b) => (Date.parse(a) > Date.parse(b) ? a : b)), units: units.map(({ id }) => id) } };
}

/**
 * For when a unit has just been finished: a plan saved earlier is complete from now on,
 * so a unit opened later does not send it back.
 */
export function noteFinishedPlans(portfolio: Portfolio, units: UnitMark[], now = new Date()): Portfolio {
  const records = portfolio.records.map((record) => (record.plan ? noteContentDone(record, units, now) : record));
  return records.some((record, i) => record !== portfolio.records[i]) ? { ...portfolio, records } : portfolio;
}

/** Plan done -> waiting for the lesson. Unchanged unless the content and the plan are done and the date is real. */
export function startPractice(portfolio: Portfolio, id: string, units: UnitMark[], lessonOn: string, now = new Date()): Portfolio {
  return update(portfolio, id, (before) => {
    const record = noteContentDone(before, units, now);
    if (!record.content_done || !record.plan || !isDay(lessonOn)) return before;
    const at = now.toISOString();
    return {
      ...record,
      updated_at: at,
      practice: record.practice
        ? { ...record.practice, lesson_on: lessonOn }
        : { started_at: at, lesson_on: lessonOn, report: emptyPart, reflection: emptyPart },
    };
  });
}

export function changePart(portfolio: Portfolio, id: string, part: PartName, fields: PracticeFields, now = new Date()): Portfolio {
  return update(portfolio, id, (record) => {
    if (!record.practice) return record;
    const { draft, saved } = record.practice[part];
    return {
      ...record,
      updated_at: now.toISOString(),
      practice: { ...record.practice, [part]: { draft: { ...draft, ...fields }, saved } },
    };
  });
}

export type PartProblem =
  | { problem: "missing"; fields: PracticeField[] }
  | { problem: "future" | "number" | "attempted" | "correct"; fields: [PracticeField] };

/** Why a part cannot be handed in yet. `today` is YYYY-MM-DD where the teacher is. */
export function partProblem(part: PartName, fields: PracticeFields, today: string): PartProblem | null {
  const value = (name: PracticeField) => fields[name]?.trim() ?? "";
  if (part === "reflection") return missingIn(reflectionNames);

  // Not every lesson can be counted, so the three counts are all there or all blank.
  const counted = countNames.some(value);
  const missing = missingIn(reportNames.filter((name) => counted || !countNames.some((count) => count === name)));
  if (missing) return missing;
  if (!isDay(value("taught_on")) || value("taught_on") > today) return { problem: "future", fields: ["taught_on"] };
  if (!counted) return null;
  const bad = countNames.find((name, i) => !/^\d{1,4}$/.test(value(name)) || (i === 0 && Number(value(name)) === 0));
  if (bad) return { problem: "number", fields: [bad] };
  const [students, attempted, correct] = countNames.map((name) => Number(value(name)));
  if (attempted > students) return { problem: "attempted", fields: ["attempted"] };
  if (correct > attempted) return { problem: "correct", fields: ["correct"] };
  return null;

  function missingIn(names: readonly PracticeField[]): PartProblem | null {
    const blank = names.filter((name) => !value(name));
    return blank.length > 0 ? { problem: "missing", fields: blank } : null;
  }
}

/** Hands in a part. Unchanged while it is incomplete, or for a reflection before the report. */
export function savePart(portfolio: Portfolio, id: string, part: PartName, today: string, now = new Date()): Portfolio {
  return update(portfolio, id, (record) => {
    const { practice } = record;
    if (!practice || partProblem(part, practice[part].draft, today)) return record;
    if (part === "reflection" && !practice.report.saved) return record;
    const at = now.toISOString();
    const { draft } = practice[part];
    return { ...record, updated_at: at, practice: { ...practice, [part]: { draft, saved: { saved_at: at, fields: draft } } } };
  });
}

export function changedSincePart({ draft, saved }: Part): boolean {
  return saved !== null && [...reportNames, ...reflectionNames].some((name) => (draft[name] ?? "") !== (saved.fields[name] ?? ""));
}

const emptyPart: Part = { draft: {}, saved: null };

function update(portfolio: Portfolio, id: string, change: (record: MicroCourseRecord) => MicroCourseRecord): Portfolio {
  return { ...portfolio, records: portfolio.records.map((record) => (record.id === id ? change(record) : record)) };
}

/** A real calendar day: 2026-02-30 is not one. */
export function isDay(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value);
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(value);
}

export function readContentDone(data: unknown): ContentDone | null {
  if (!isObject(data) || !isDate(data.at) || !Array.isArray(data.units)) return null;
  const units = data.units.filter((unit): unit is string => typeof unit === "string" && unit !== "");
  return units.length > 0 ? { at: data.at, units } : null;
}

/** Drops anything whose earlier step is missing, so edited data cannot skip ahead. */
export function readPractice(data: unknown, ready: boolean): Practice | null {
  if (!ready || !isObject(data) || !isDate(data.started_at) || !isDay(text(data.lesson_on))) return null;
  const report = readPart("report", data.report);
  const reflection = readPart("reflection", data.reflection);
  return {
    started_at: data.started_at,
    lesson_on: text(data.lesson_on),
    report,
    reflection: report.saved ? reflection : { ...reflection, saved: null },
  };
}

function readPart(part: PartName, data: unknown): Part {
  if (!isObject(data)) return emptyPart;
  const saved = isObject(data.saved) && isDate(data.saved.saved_at) ? data.saved : null;
  const fields = readFields(saved?.fields);
  // The date was checked against the day it was handed in, so only its form is checked here.
  const complete = saved !== null && partProblem(part, fields, "9999-12-31") === null;
  return {
    draft: readFields(data.draft),
    saved: complete ? { saved_at: saved.saved_at as string, fields } : null,
  };
}

function readFields(data: unknown): PracticeFields {
  if (!isObject(data)) return {};
  return Object.fromEntries(
    [...reportNames, ...reflectionNames].flatMap((name) => (typeof data[name] === "string" ? [[name, data[name]]] : [])),
  );
}

/**
 * A whole course's own classroom practice (D-15), for a course whose plan is
 * the teacher's redesigned unit rather than a worksheet: backward design
 * takes its own unit into class, reports and reflects here, instead of
 * sending the teacher to another course's practice page. The cycle, its
 * fields and its guards are the same as a micro-course record's; only what
 * counts as "ready" differs, and the caller works that out from saved
 * progress (every open module finished, and the teacher's own redesigned
 * work written) so stored data alone cannot skip ahead.
 */
export function coursePracticeReady(units: UnitMark[], ownWork: string): boolean {
  return allFinished(units) && ownWork.trim() !== "";
}

export function coursePracticeState(practice: Practice | undefined, units: UnitMark[], ownWork: string): CourseState {
  if (practice?.reflection.saved) return "reflected";
  if (practice?.report.saved) return "reported";
  if (practice) return "waiting";
  if (coursePracticeReady(units, ownWork)) return "plan-done";
  if (allFinished(units)) return "content-done";
  return units.some(({ started, finished }) => started || finished) ? "learning" : "not-started";
}

/** Plan done -> waiting for the lesson. Unchanged unless ready and the date is real. */
export function startCoursePractice(portfolio: Portfolio, courseId: string, ready: boolean, lessonOn: string, now = new Date()): Portfolio {
  if (!ready || !isDay(lessonOn)) return portfolio;
  const existing = portfolio.coursePractice[courseId];
  const at = now.toISOString();
  return {
    ...portfolio,
    coursePractice: {
      ...portfolio.coursePractice,
      [courseId]: existing
        ? { ...existing, lesson_on: lessonOn }
        : { started_at: at, lesson_on: lessonOn, report: emptyPart, reflection: emptyPart },
    },
  };
}

export function changeCoursePracticePart(portfolio: Portfolio, courseId: string, part: PartName, fields: PracticeFields): Portfolio {
  const practice = portfolio.coursePractice[courseId];
  if (!practice) return portfolio;
  const { draft, saved } = practice[part];
  return {
    ...portfolio,
    coursePractice: { ...portfolio.coursePractice, [courseId]: { ...practice, [part]: { draft: { ...draft, ...fields }, saved } } },
  };
}

/** Hands in a part. Unchanged while not ready, incomplete, or a reflection before the report. */
export function saveCoursePracticePart(portfolio: Portfolio, courseId: string, part: PartName, today: string, ready: boolean, now = new Date()): Portfolio {
  const practice = portfolio.coursePractice[courseId];
  if (!ready || !practice || partProblem(part, practice[part].draft, today)) return portfolio;
  if (part === "reflection" && !practice.report.saved) return portfolio;
  const at = now.toISOString();
  const { draft } = practice[part];
  return {
    ...portfolio,
    coursePractice: {
      ...portfolio.coursePractice,
      [courseId]: { ...practice, [part]: { draft, saved: { saved_at: at, fields: draft } } },
    },
  };
}

/** Stored course practice, shape-checked; readiness is re-derived from progress when used. */
export function readCoursePractice(data: unknown): Record<string, Practice> {
  if (!isObject(data)) return {};
  return Object.fromEntries(
    Object.entries(data).flatMap(([courseId, value]) => {
      const practice = readPractice(value, true);
      return practice ? [[courseId, practice]] : [];
    }),
  );
}
