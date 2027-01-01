/**
 * Progress Engine for My Learning (SPEC §5.3, §8): counts and picks by fixed rules from what this
 * browser saved. No model, no total score, and nothing here is stored.
 *
 * Multi-course (D-23): the engine takes every course the teacher is in as
 * `courses: CourseEntry[]`. A "micro" course carries the worksheet/record
 * flow (plans, practice, reflection); a "modules" course is a plain module
 * list with an optional capstone-works builder — the flagship
 * backward-design course is one of those, not a special case in the page.
 * Adding another course is adding one entry; no rule below names a course.
 */
import type { PieceState } from "../course/capstone.ts";
import { conceptMarks, emptyProgress, understood, type Progress } from "../course/progress.ts";
import { worksheetOf, type Course, type Unit } from "../course/types.ts";
import { fileDate } from "../download.ts";
import { roundState, type RoundState } from "../experiment/round.ts";
import { findExperiment, type ExperimentRecord } from "../portfolio/experiment.ts";
import { courseState, neededUnits, type CourseState, type UnitMark } from "../portfolio/practice.ts";
import {
  missingFields,
  resolveSheet,
  type ExampleTexts,
  type MicroCourseRecord,
  type Portfolio,
  type SheetField,
} from "../portfolio/record.ts";
import { activeRecord, findResume, type Resume } from "../portfolio/resume.ts";

export type Round = { id: string; startsOn: string | null };

/** One course in My Learning, with the progress saved for its units. */
export type CourseEntry = {
  course: Course<string>;
  /** Progress in each unit the teacher takes in the player, by unit id. Missing units count as untouched. */
  progress: Record<string, Progress>;
  /** "micro": worksheet/record flow. "modules": module list only (the flagship course). */
  kind: "micro" | "modules";
  /** Capstone pieces gathered from this course's writing, when the course has them. */
  works?: (progress: Record<string, Progress>) => PieceState[];
};

/** Everything the rules look at. */
export type Learning = {
  courses: CourseEntry[];
  portfolio: Portfolio;
  examples: ExampleTexts;
  rounds: Round[];
  /** YYYY-MM-DD where the teacher is. */
  today: string;
  /** YYYY-MM-DD in Taipei, which the rounds follow. */
  roundToday: string;
};

/** Days without a change before unfinished work is brought up as left behind. */
export const stalledAfter = 7;

/** The course carrying the worksheet/record flow; the first course when none is marked micro. */
const microOf = ({ courses }: Learning): CourseEntry => courses.find(({ kind }) => kind === "micro") ?? courses[0];

/** One course's entry by id, or the micro course when no id is given. */
export const entryOf = (learning: Learning, courseId?: string): CourseEntry | undefined =>
  courseId ? learning.courses.find(({ course }) => course.id === courseId) : microOf(learning);

const openUnits = ({ units }: Course<string>) => units.filter(({ status }) => status === "open");
/** Open units taken in the player. The worksheet is not one: its plan counts instead. */
export const playedUnits = (course: Course<string>) => openUnits(course).filter((unit) => !worksheetOf(unit));

const hasStarted = ({ finished, reached, choices }: Progress) => finished || reached > 0 || Object.keys(choices).length > 0;

const progressOf = ({ progress }: CourseEntry, unitId: string): Progress => progress[unitId] ?? emptyProgress;

const marksOf = (entry: CourseEntry): UnitMark[] =>
  playedUnits(entry.course).map(({ id }) => {
    const saved = progressOf(entry, id);
    return { id, started: hasStarted(saved), finished: saved.finished, finishedAt: saved.finishedAt };
  });

const recordsOf = ({ course }: CourseEntry, portfolio: Portfolio) =>
  portfolio.records.filter(({ micro_course }) => micro_course.split("/")[0] === course.id);

/** Finished now, or counted in a record earlier: looking back at a unit does not undo it. */
const isTaken = (entry: CourseEntry, portfolio: Portfolio, unit: Unit<string>) =>
  worksheetOf(unit)
    ? recordsOf(entry, portfolio).some(({ plan }) => plan)
    : progressOf(entry, unit.id).finished ||
      recordsOf(entry, portfolio).some(({ content_done }) => content_done?.units.includes(unit.id));

const nextUnit = (entry: CourseEntry, portfolio: Portfolio) =>
  playedUnits(entry.course).find((unit) => !isTaken(entry, portfolio, unit));

/** Its content is done: every open unit, or only its own one for a teacher from the micro-course. */
const isReady = (entry: CourseEntry, portfolio: Portfolio, record: MicroCourseRecord) =>
  Boolean(record.content_done) || neededUnits(record, playedUnits(entry.course)).every((unit) => isTaken(entry, portfolio, unit));

// ---- Reports waiting ----

export type Pending =
  | { kind: "lesson"; record: MicroCourseRecord; lessonOn: string; due: boolean }
  | { kind: "experiment"; record: ExperimentRecord; round: RoundState; due: boolean };

/** Reports the teacher said they would write, due ones first, then by date. A report handed in drops out. */
export function pendingReports({ portfolio, rounds, today, roundToday }: Pick<Learning, "portfolio" | "rounds" | "today" | "roundToday">): Pending[] {
  const lessons = portfolio.records.flatMap((record): Pending[] => {
    if (!record.practice || record.practice.report.saved) return [];
    const lessonOn = record.practice.lesson_on;
    return [{ kind: "lesson", record, lessonOn, due: lessonOn <= today }];
  });
  lessons.sort((a, b) => (a.kind === "lesson" && b.kind === "lesson" ? a.lessonOn.localeCompare(b.lessonOn) : 0));
  const experiments = portfolio.experiments.flatMap((record): Pending[] => {
    const round = rounds.find(({ id }) => id === record.round);
    if (!round || !owesReport(record)) return [];
    const state = roundState(round.startsOn, roundToday);
    return [{ kind: "experiment", record, round: state, due: state.is === "running" || state.is === "ended" }];
  });
  const all = [...lessons, ...experiments];
  return [...all.filter(({ due }) => due), ...all.filter(({ due }) => !due)];
}

/** Watching asks for no report. Moving up to the full experiment after a short report asks for the longer one. */
const owesReport = ({ level, report }: ExperimentRecord) =>
  level !== "observe" && (!report || (level === "full" && report.level === "try"));

// ---- Where the teacher stopped ----

export type LastPlace =
  | { at: "unit"; unit: Unit<string>; step: number }
  | { at: "experiment"; record: ExperimentRecord }
  | { at: "record"; resume: Exclude<Resume, { ask: "unit" }> };

/** The place touched last. Falls back to the micro course's own next question when nothing newer is open. */
export function lastPlace(learning: Learning): LastPlace | null {
  const entry = microOf(learning);
  const { portfolio, examples, today } = learning;
  const units = playedUnits(entry.course);
  const at = (value: string | undefined) => (value ? Date.parse(value) : 0);
  const open: { time: number; place: LastPlace }[] = [
    ...units
      .filter(({ id }) => hasStarted(progressOf(entry, id)) && !progressOf(entry, id).finished)
      .map((unit) => ({ time: at(progressOf(entry, unit.id).savedAt), place: unitPlace(unit) })),
    ...portfolio.experiments
      .filter((record) => owesReport(record) && Object.values(record.fields).some((text) => text.trim()))
      .map((record) => ({ time: at(record.updated_at), place: { at: "experiment", record } as const })),
  ];
  const newest = open.reduce<(typeof open)[number] | undefined>((a, b) => (a && a.time >= b.time ? a : b), undefined);
  // Finishing a unit is also something the teacher did: the next question comes after it.
  const done = units.map(({ id }) => at(progressOf(entry, id).finishedAt));
  if (newest && newest.time > Math.max(at(activeRecord(portfolio)?.updated_at), ...done)) return newest.place;

  const resume = findResume(portfolio, marksOf(entry), examples, today);
  if (!resume) return null;
  if (resume.ask !== "unit") return { at: "record", resume };
  const unit = units.find(({ id }) => id === resume.unitId);
  return unit ? unitPlace(unit) : null;

  function unitPlace(unit: Unit<string>): LastPlace {
    return { at: "unit", unit, step: progressOf(entry, unit.id).step };
  }
}

// ---- A course and its states ----

export type UnitStatus = "coming-soon" | "not-started" | "started" | "done";

/** One course's overview: the micro course by default, any course by id. */
export function courseOverview(
  learning: Learning,
  courseId?: string,
): {
  state: CourseState;
  units: { unit: Unit<string>; status: UnitStatus; step: number }[];
  /** Lesson plans still on their way, newest first. */
  plans: { record: MicroCourseRecord; state: CourseState }[];
} {
  const entry = entryOf(learning, courseId) ?? microOf(learning);
  const marks = marksOf(entry);
  const records = recordsOf(entry, learning.portfolio);
  return {
    state: courseState(activeRecord({ ...learning.portfolio, records }), marks),
    units: entry.course.units.map((unit) => ({ unit, status: status(unit), step: entry.progress[unit.id]?.step ?? 0 })),
    plans: records
      .map((record) => ({ record, state: courseState(record, marks) }))
      .filter(({ state }) => state !== "reflected")
      .reverse(),
  };

  function status(unit: Unit<string>): UnitStatus {
    if (unit.status !== "open") return "coming-soon";
    if (isTaken(entry, learning.portfolio, unit)) return "done";
    const started = worksheetOf(unit) ? records.some(hasWriting) : hasStarted(progressOf(entry, unit.id));
    return started ? "started" : "not-started";
  }
}

const hasWriting = ({ sheet }: MicroCourseRecord) => Object.values(sheet.answers).some((text) => text.trim());

// ---- A modules course (the flagship shape, for any course) ----

export type ModuleStatus = "not-started" | "started" | "done";

export type ModuleState = {
  unit: Unit<string>;
  status: ModuleStatus;
  /** Step being shown, 0-based; only meaningful while started. */
  step: number;
  steps: number;
  finishedAt?: string;
  /** Reflection fields with writing in them: the module's work so far. */
  written: number;
};

export type CourseModules = {
  modules: ModuleState[];
  done: number;
  total: number;
  /** First module not finished yet, or null when they are all done. */
  next: ModuleState | null;
  /** True once the teacher has touched any module. */
  started: boolean;
  /** Capstone pieces gathered from the writing; empty when the course declares none. */
  works: PieceState[];
  worksWritten: number;
};

const touched = (progress: Progress) =>
  progress.finished ||
  progress.reached > 0 ||
  Object.keys(progress.choices).length > 0 ||
  Object.values(progress.reflections).some((text) => text.trim());

/**
 * A modules course as My Learning and the portfolio show it: module
 * progress and capstone pieces, worked out from the same saved progress
 * the module player writes. Nothing here is stored.
 */
export function courseModules(entry: CourseEntry): CourseModules {
  const modules = entry.course.units
    .filter(({ status }) => status === "open")
    .map((unit): ModuleState => {
      const saved = entry.progress[unit.id];
      return {
        unit,
        status: saved?.finished ? "done" : saved && touched(saved) ? "started" : "not-started",
        step: saved?.step ?? 0,
        steps: unit.steps.length,
        finishedAt: saved?.finishedAt,
        written: saved ? Object.values(saved.reflections).filter((text) => text.trim()).length : 0,
      };
    });
  const works = entry.works?.(entry.progress) ?? [];
  return {
    modules,
    done: modules.filter(({ status }) => status === "done").length,
    total: modules.length,
    next: modules.find(({ status }) => status !== "done") ?? null,
    started: modules.some(({ status }) => status !== "not-started"),
    works,
    worksWritten: works.filter(({ status }) => status === "draft").length,
  };
}

/** courseModules for one of the learning's courses, by id. */
export const modulesOf = (learning: Learning, courseId: string): CourseModules | undefined => {
  const entry = entryOf(learning, courseId);
  return entry ? courseModules(entry) : undefined;
};

// ---- Five kinds of progress ----

export type Dimensions = {
  learning: { done: number; open: number; coming: Unit<string>[] };
  /** Check questions the teacher got right; opening the explanation does not count. `total` is 0 while no open unit has any. */
  mastery: { passed: number; total: number };
  making: { plans: number; drafts: number };
  practice: { waiting: number; reported: number; experiments: number };
};

/**
 * Kept apart on purpose: there is no sum and no overall percentage (SPEC §5.3).
 * Counts belong to one course — the micro course by default; shared-round
 * experiments are the teacher's, not one course's, so they count either way.
 */
export function dimensions(learning: Learning, courseId?: string): Dimensions {
  const entry = entryOf(learning, courseId) ?? microOf(learning);
  const { course } = entry;
  const open = openUnits(course);
  const checks = playedUnits(course).flatMap((unit) => conceptMarks(unit, progressOf(entry, unit.id)));
  const records = recordsOf(entry, learning.portfolio);
  return {
    learning: {
      done: open.filter((unit) => isTaken(entry, learning.portfolio, unit)).length,
      open: open.length,
      coming: course.units.filter(({ status }) => status !== "open"),
    },
    mastery: { passed: understood(checks), total: checks.length },
    making: {
      plans: records.filter(({ plan }) => plan).length,
      drafts: records.filter((record) => !record.plan && hasWriting(record)).length,
    },
    practice: {
      waiting: records.filter(({ practice }) => practice && !practice.report.saved).length,
      reported: records.filter(({ practice }) => practice?.report.saved).length,
      experiments: learning.portfolio.experiments.filter(({ report }) => report).length,
    },
  };
}

// ---- Suggestions for today ----

export type Suggestion = { /** Whole days since it was last touched, when that is long enough to mention. */ idle?: number } & (
  | { task: "report"; record: MicroCourseRecord; daysLate: number }
  | { task: "experiment-report"; record: ExperimentRecord; round: RoundState }
  | { task: "reflect"; record: MicroCourseRecord }
  | { task: "unit"; unit: Unit<string>; /** Steps not finished yet, counting the one reached. */ left: number; is: "first" | "started" | "next" | "new" }
  | { task: "sheet"; record?: MicroCourseRecord; missing: SheetField[] }
  | { task: "schedule"; record: MicroCourseRecord }
  | { task: "again"; record: MicroCourseRecord }
  | { task: "join"; round: Round; /** Days left, counting today. */ left: number }
);

/**
 * In this order, at most `limit`: lesson reports due, experiment reports due, reflections,
 * work left behind, then what is left to finish. Starting something new only fills a gap.
 * The unit/sheet tasks come from the micro course; reports span every course.
 */
export function suggestions(learning: Learning, limit = 3): Suggestion[] {
  const entry = microOf(learning);
  const { portfolio, examples, today } = learning;
  const records = recordsOf(entry, portfolio);
  const due = pendingReports(learning).filter((item) => item.due);
  const first: Suggestion[] = [
    ...due.map((item): Suggestion =>
      item.kind === "lesson"
        ? { task: "report", record: item.record, daysLate: daysBetween(item.lessonOn, today) }
        : { task: "experiment-report", record: item.record, round: item.round },
    ),
    ...records
      .filter(({ practice }) => practice?.report.saved && !practice.reflection.saved)
      .map((record): Suggestion => ({ task: "reflect", record, ...idle(record.updated_at) })),
  ];

  const unfinished: Suggestion[] = [];
  const unit = nextUnit(entry, portfolio);
  // Units beyond the micro-course are an offer, so they come after the teacher's own plan.
  const micro = records.filter(({ hypotheses }) => hypotheses.length > 0);
  const optional = micro.length > 0 && records.every((record) => isReady(entry, portfolio, record));
  const offer: Suggestion[] = [];
  if (unit) {
    const saved = progressOf(entry, unit.id);
    const started = hasStarted(saved);
    const done = playedUnits(entry.course).some((other) => isTaken(entry, portfolio, other));
    (optional ? offer : unfinished).push({
      task: "unit",
      unit,
      left: unit.steps.length - saved.reached,
      is: started ? "started" : records.some((record) => record.content_done && !micro.includes(record)) ? "new" : done ? "next" : "first",
      ...(started ? idle(saved.savedAt) : {}),
    });
  }
  for (const record of records) {
    if (record.practice) continue;
    if (!record.plan) {
      // A blank draft waits for the units; one with writing in it can go on now.
      if (!isReady(entry, portfolio, record) && !hasWriting(record)) continue;
      unfinished.push({ task: "sheet", record, missing: missingFields(resolveSheet(record.sheet, examples)), ...idle(record.updated_at) });
    } else if (isReady(entry, portfolio, record)) {
      unfinished.push({ task: "schedule", record, ...idle(record.updated_at) });
    }
  }
  unfinished.push(...offer);
  if (!unit && records.length === 0) unfinished.push({ task: "sheet", missing: [] });

  const list = [...first, ...unfinished.filter((item) => item.idle), ...unfinished.filter((item) => !item.idle)];
  const last = records.at(-1);
  if (list.length === 0 && last?.practice?.reflection.saved) list.push({ task: "again", record: last });
  for (const round of learning.rounds) {
    const state = roundState(round.startsOn, learning.roundToday);
    if (state.is === "running" && !findExperiment(portfolio, round.id)) list.push({ task: "join", round, left: state.left });
  }
  return list.slice(0, limit);

  function idle(iso: string | undefined): { idle?: number } {
    const days = iso ? daysBetween(fileDate(new Date(iso)), today) : 0;
    return days >= stalledAfter ? { idle: days } : {};
  }
}

const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
