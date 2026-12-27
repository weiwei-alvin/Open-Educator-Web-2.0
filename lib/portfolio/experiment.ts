/** A teacher's own part in a shared experiment, kept in the portfolio (SPEC §6, §7.1). */
import { isDate, isObject, text } from "./read.ts";
import type { Portfolio } from "./record.ts";

export const levels = ["observe", "try", "full"] as const;
export type Level = (typeof levels)[number];

export const sentenceFields = ["happened", "surprised", "change"] as const;
export const countFields = {
  1: ["total_1", "found_1", "explained_1"],
  2: ["total_2", "found_2", "explained_2"],
} as const;

const tryFields = ["sample", "age", "conditions", ...sentenceFields] as const;
/** In reading order. */
const fullFields = [
  "sample",
  "age",
  "conditions",
  "prediction",
  ...countFields[1],
  "evidence_1",
  "adjusted",
  ...countFields[2],
  "evidence_2",
  ...sentenceFields,
] as const;
export type ReportField = (typeof fullFields)[number];
export type ReportFields = Partial<Record<ReportField, string>>;

/** What a report at each level holds. Watching asks for nothing. */
export const fieldsOf: Record<Level, readonly ReportField[]> = { observe: [], try: tryFields, full: fullFields };
/** Everything a level asks for is needed, except the class conditions. */
const optional: readonly ReportField[] = ["conditions"];

export type ExperimentRecord = {
  id: string;
  created_at: string;
  updated_at: string;
  language: "zh" | "en";
  round: string;
  level: Level;
  /** Reports can't be shared yet, so this has one value. Sharing will need consent per report. */
  visibility: "private";
  /** The draft, saved while typing. Fields of another level stay when the level changes. */
  fields: ReportFields;
  /** Set when the teacher hands in the report: a snapshot of what the level asks for. */
  report: { saved_at: string; level: Level; fields: ReportFields } | null;
};

export const findExperiment = (portfolio: Portfolio, round: string): ExperimentRecord | undefined =>
  portfolio.experiments.find((record) => record.round === round);

type Change = { level?: Level; fields?: ReportFields };

/** Joins the round, or changes the teacher's existing record for it. One record per round. */
export function changeExperiment(
  portfolio: Portfolio,
  { round, language }: { round: string; language: "zh" | "en" },
  { level, fields }: Change,
  now = new Date(),
): Portfolio {
  const at = now.toISOString();
  const found = findExperiment(portfolio, round);
  const before: ExperimentRecord = found ?? {
    id: crypto.randomUUID(),
    created_at: at,
    updated_at: at,
    language,
    round,
    level: "try",
    visibility: "private",
    fields: {},
    report: null,
  };
  const record: ExperimentRecord = {
    ...before,
    updated_at: at,
    level: level ?? before.level,
    fields: { ...before.fields, ...fields },
  };
  return {
    ...portfolio,
    local_id: portfolio.local_id || crypto.randomUUID(),
    experiments: found
      ? portfolio.experiments.map((item) => (item === found ? record : item))
      : [...portfolio.experiments, record],
  };
}

export function removeExperiment(portfolio: Portfolio, id: string): Portfolio {
  return { ...portfolio, experiments: portfolio.experiments.filter((record) => record.id !== id) };
}

export function missingReportFields(level: Level, fields: ReportFields): ReportField[] {
  return fieldsOf[level].filter((field) => !optional.includes(field) && !fields[field]?.trim());
}

export type CountProblem = { field: ReportField; problem: "number" | "found" | "explained" };

/** The first count in each attempt that can't be right. Blank counts are not a problem here. */
export function countProblems(level: Level, fields: ReportFields): CountProblem[] {
  if (level !== "full") return [];
  return ([1, 2] as const).flatMap((attempt): CountProblem[] => {
    const names = countFields[attempt];
    const values = names.map((name) => fields[name]?.trim() ?? "");
    const bad = values.findIndex((value, i) => value !== "" && (!/^\d{1,4}$/.test(value) || (i === 0 && Number(value) === 0)));
    if (bad >= 0) return [{ field: names[bad], problem: "number" }];
    const [total, found, explained] = values.map((value) => (value === "" ? null : Number(value)));
    if (total !== null && found !== null && found > total) return [{ field: names[1], problem: "found" }];
    if (found !== null && explained !== null && explained > found) return [{ field: names[2], problem: "explained" }];
    return [];
  });
}

const isComplete = (level: Level, fields: ReportFields) =>
  level !== "observe" && missingReportFields(level, fields).length === 0 && countProblems(level, fields).length === 0;

const fieldsFor = (level: Level, fields: ReportFields): ReportFields =>
  Object.fromEntries(fieldsOf[level].map((field) => [field, fields[field] ?? ""]));

/** Hands in the report. Returns the portfolio unchanged while it is incomplete. */
export function saveReport(portfolio: Portfolio, round: string, now = new Date()): Portfolio {
  const found = findExperiment(portfolio, round);
  if (!found || !isComplete(found.level, found.fields)) return portfolio;
  const at = now.toISOString();
  const report = { saved_at: at, level: found.level, fields: fieldsFor(found.level, found.fields) };
  return {
    ...portfolio,
    experiments: portfolio.experiments.map((item) => (item === found ? { ...item, updated_at: at, report } : item)),
  };
}

export function changedSinceReport({ level, fields, report }: ExperimentRecord): boolean {
  return (
    report !== null &&
    (report.level !== level || fieldsOf[level].some((field) => (report.fields[field] ?? "") !== (fields[field] ?? "")))
  );
}

/** What to show for a record: the report handed in, or the draft so far. */
export const shownReport = ({ level, fields, report }: ExperimentRecord): { level: Level; fields: ReportFields } =>
  report ?? { level, fields: fieldsFor(level, fields) };

export function readExperiments(data: unknown): ExperimentRecord[] {
  if (!Array.isArray(data)) return [];
  return data.flatMap((item): ExperimentRecord[] => {
    if (!isObject(item) || !text(item.id) || !text(item.round) || !isDate(item.created_at)) return [];
    const level = readLevel(item.level);
    if (!level) return [];
    return [
      {
        id: text(item.id),
        created_at: item.created_at,
        updated_at: isDate(item.updated_at) ? item.updated_at : item.created_at,
        language: item.language === "en" ? "en" : "zh",
        round: text(item.round),
        level,
        visibility: "private",
        fields: readFields(item.fields),
        report: readReport(item.report),
      },
    ];
  });
}

function readReport(data: unknown): ExperimentRecord["report"] {
  if (!isObject(data) || !isDate(data.saved_at)) return null;
  const level = readLevel(data.level);
  const fields = readFields(data.fields);
  // Editing stored data must not turn an unfinished report into a finished one.
  if (!level || !isComplete(level, fields)) return null;
  return { saved_at: data.saved_at, level, fields: fieldsFor(level, fields) };
}

const readLevel = (value: unknown): Level | undefined => levels.find((level) => level === value);

function readFields(data: unknown): ReportFields {
  if (!isObject(data)) return {};
  return Object.fromEntries(
    fullFields.flatMap((field) => (typeof data[field] === "string" ? [[field, data[field]]] : [])),
  );
}
