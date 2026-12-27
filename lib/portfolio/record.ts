/**
 * What this browser remembers about a teacher's micro-courses (SPEC §7.1, §11).
 * Plain functions over plain data: nothing here touches storage or the network.
 */

export const PORTFOLIO_KEY = "oew:portfolio:v1";
export const SCHEMA = "oew.portfolio/0.1";

/** Worksheet fields in reading order. Labels, hints and examples are course content (unit 3). */
export const sheetFields = [
  "topic",
  "outcome",
  "evidence_task",
  "attempt",
  "accuracy",
  "activities",
  "scaffold",
  "parallel_task",
  "next_step",
  "prediction",
  "compare_later",
] as const;
export type SheetField = (typeof sheetFields)[number];

/** `Sheet.example` value that uses `Sheet.prefill`. */
export const fromDifficulty = "from-difficulty";

/** Only the teacher can fill these: an example is shown next to them, never put in them. */
export const ownFields: readonly SheetField[] = ["next_step", "prediction", "compare_later"];

/** Without these the plan cannot be marked as done. */
export const requiredFields: readonly SheetField[] = [
  "outcome",
  "evidence_task",
  "activities",
  "next_step",
  "prediction",
];

export type Hypothesis = {
  text: string;
  support: string;
  counter_evidence: string;
  missing: string;
  /** The teacher rewrote the text. */
  edited: boolean;
};

export type Sheet = {
  /**
   * What fills the fields the teacher has not touched: an example's id, `fromDifficulty`
   * for `prefill` below, or null for blank fields.
   */
  example: string | null;
  /** Texts prepared from the teacher's difficulty (ticket 06). Not the teacher's own words. */
  prefill: Partial<Record<SheetField, string>>;
  /** Only what the teacher wrote. An empty string means they cleared the field. */
  answers: Partial<Record<SheetField, string>>;
};

export type SavedPlan = {
  saved_at: string;
  /** Every field as the teacher saw it when saving, so it reads the same later. */
  fields: Record<SheetField, string>;
  /** Fields still showing the example's or the prepared text when saved. */
  from_example: SheetField[];
  /** The sheet at that moment, to tell whether it has changed since. */
  sheet: Sheet;
};

export type MicroCourseRecord = {
  id: string;
  created_at: string;
  updated_at: string;
  language: "zh" | "en";
  /** Course and unit, for example "teaching-present-perfect/unit-1". */
  micro_course: string;
  /** In the teacher's own words. */
  difficulty: string;
  /** Student evidence, as the teacher described it. */
  evidence: string;
  /** Code of the no-key option the teacher picked (ticket 06), or null. */
  situation: string | null;
  /** Only hypotheses the teacher confirmed or rewrote. */
  hypotheses: Hypothesis[];
  /** Who wrote the hypotheses; null when there was no diagnosis. */
  mode: "agent" | "scripted" | null;
  sheet: Sheet;
  /** Set when the teacher confirms the plan. Until then this is a draft. */
  plan: SavedPlan | null;
};

export type Portfolio = {
  schema: typeof SCHEMA;
  /** Random and not linked to a name or an email. */
  local_id: string;
  /** The record the worksheet is showing. */
  current: string | null;
  /** Oldest first. */
  records: MicroCourseRecord[];
};

export const emptyPortfolio: Portfolio = { schema: SCHEMA, local_id: "", current: null, records: [] };
export const defaultSheet: Sheet = { example: "present-perfect", prefill: {}, answers: {} };
export const defaultMicroCourse = "teaching-present-perfect/unit-1";

/** What ticket 06 and the worksheet pass in; everything else is filled here. */
export type RecordStart = Partial<
  Pick<MicroCourseRecord, "micro_course" | "difficulty" | "evidence" | "situation" | "hypotheses" | "mode" | "sheet">
> & { language: "zh" | "en" };
export type RecordChange = Partial<Pick<MicroCourseRecord, "difficulty" | "evidence" | "hypotheses" | "mode" | "sheet">>;

export function currentRecord(portfolio: Portfolio): MicroCourseRecord | undefined {
  return portfolio.records.find(({ id }) => id === portfolio.current);
}

/** Adds a record and makes it current. Earlier records, drafts included, stay. */
export function startRecord(portfolio: Portfolio, start: RecordStart, now = new Date()): Portfolio {
  const at = now.toISOString();
  const record: MicroCourseRecord = {
    id: crypto.randomUUID(),
    created_at: at,
    updated_at: at,
    language: start.language,
    micro_course: start.micro_course ?? defaultMicroCourse,
    difficulty: start.difficulty ?? "",
    evidence: start.evidence ?? "",
    situation: start.situation ?? null,
    hypotheses: start.hypotheses ?? [],
    mode: start.mode ?? null,
    sheet: start.sheet ?? defaultSheet,
    plan: null,
  };
  return {
    ...portfolio,
    local_id: portfolio.local_id || crypto.randomUUID(),
    current: record.id,
    records: [...portfolio.records, record],
  };
}

export function changeRecord(portfolio: Portfolio, id: string, change: RecordChange, now = new Date()): Portfolio {
  return replace(portfolio, id, (record) => ({ ...record, ...change, updated_at: now.toISOString() }));
}

/** Leaves the worksheet empty for a new plan; the record itself stays. */
export function setCurrent(portfolio: Portfolio, id: string | null): Portfolio {
  return { ...portfolio, current: id };
}

export function removeRecord(portfolio: Portfolio, id: string): Portfolio {
  return {
    ...portfolio,
    current: portfolio.current === id ? null : portfolio.current,
    records: portfolio.records.filter((record) => record.id !== id),
  };
}

/** Example texts in one language: example id -> field -> text. */
export type ExampleTexts = Record<string, Partial<Record<SheetField, string>>>;

/** The example's or the prepared text for a field. For `ownFields` it is only a suggestion. */
export function suggestedText(sheet: Sheet, field: SheetField, examples: ExampleTexts): string {
  const texts = sheet.example === fromDifficulty ? sheet.prefill : examples[sheet.example ?? ""];
  return texts?.[field] ?? "";
}

export function isFromExample(sheet: Sheet, field: SheetField, examples: ExampleTexts): boolean {
  return (
    sheet.answers[field] === undefined &&
    !ownFields.includes(field) &&
    suggestedText(sheet, field, examples) !== ""
  );
}

/** What each field shows: the teacher's words, or the chosen example where they wrote nothing. */
export function resolveSheet(sheet: Sheet, examples: ExampleTexts): Record<SheetField, string> {
  return Object.fromEntries(
    sheetFields.map((field) => [
      field,
      isFromExample(sheet, field, examples)
        ? suggestedText(sheet, field, examples)
        : (sheet.answers[field] ?? ""),
    ]),
  ) as Record<SheetField, string>;
}

export function missingFields(fields: Record<SheetField, string>): SheetField[] {
  return requiredFields.filter((field) => !fields[field].trim());
}

/** Marks the plan as done. Returns the portfolio unchanged while a required field is empty. */
export function savePlan(portfolio: Portfolio, id: string, examples: ExampleTexts, now = new Date()): Portfolio {
  return replace(portfolio, id, (record) => {
    const fields = resolveSheet(record.sheet, examples);
    if (missingFields(fields).length > 0) return record;
    const at = now.toISOString();
    return {
      ...record,
      updated_at: at,
      plan: {
        saved_at: at,
        fields,
        from_example: sheetFields.filter((field) => isFromExample(record.sheet, field, examples)),
        sheet: record.sheet,
      },
    };
  });
}

export function changedSincePlan({ sheet, plan }: MicroCourseRecord): boolean {
  return (
    plan !== null &&
    (plan.sheet.example !== sheet.example ||
      sheetFields.some((field) => plan.sheet.answers[field] !== sheet.answers[field]))
  );
}

function replace(
  portfolio: Portfolio,
  id: string,
  change: (record: MicroCourseRecord) => MicroCourseRecord,
): Portfolio {
  return {
    ...portfolio,
    records: portfolio.records.map((record) => (record.id === id ? change(record) : record)),
  };
}

/** True when something is stored but this version cannot read it as a portfolio. */
export function isUnreadable(raw: string | null): boolean {
  if (raw === null) return false;
  const data = json(raw);
  return !isObject(data) || data.schema !== SCHEMA || !Array.isArray(data.records);
}

/** Reads the stored portfolio, dropping records and values that do not fit the format. */
export function parsePortfolio(raw: string | null): Portfolio {
  if (raw === null || isUnreadable(raw)) return emptyPortfolio;
  const data = json(raw) as Record<string, unknown>;
  const records = (data.records as unknown[]).flatMap((item) => readRecord(item) ?? []);
  return {
    schema: SCHEMA,
    local_id: text(data.local_id),
    current: records.some(({ id }) => id === data.current) ? (data.current as string) : null,
    records,
  };
}

function readRecord(data: unknown): MicroCourseRecord | undefined {
  if (!isObject(data) || !text(data.id) || !isDate(data.created_at)) return undefined;
  return {
    id: text(data.id),
    created_at: data.created_at,
    updated_at: isDate(data.updated_at) ? data.updated_at : data.created_at,
    language: data.language === "en" ? "en" : "zh",
    micro_course: text(data.micro_course) || defaultMicroCourse,
    difficulty: text(data.difficulty),
    evidence: text(data.evidence),
    situation: text(data.situation) || null,
    hypotheses: (Array.isArray(data.hypotheses) ? data.hypotheses : []).flatMap((item) =>
      isObject(item) && text(item.text)
        ? {
            text: text(item.text),
            support: text(item.support),
            counter_evidence: text(item.counter_evidence),
            missing: text(item.missing),
            edited: item.edited === true,
          }
        : [],
    ),
    mode: data.mode === "agent" || data.mode === "scripted" ? data.mode : null,
    sheet: readSheet(data.sheet),
    plan: readPlan(data.plan),
  };
}

function readSheet(data: unknown): Sheet {
  if (!isObject(data)) return defaultSheet;
  return {
    example: text(data.example) || null,
    prefill: readFields(data.prefill),
    answers: readFields(data.answers),
  };
}

function readPlan(data: unknown): SavedPlan | null {
  if (!isObject(data) || !isDate(data.saved_at)) return null;
  const saved = readFields(data.fields);
  const fields = Object.fromEntries(sheetFields.map((field) => [field, saved[field] ?? ""])) as Record<SheetField, string>;
  // Editing stored data must not turn an unfinished plan into a finished one.
  if (missingFields(fields).length > 0) return null;
  const from = Array.isArray(data.from_example) ? data.from_example : [];
  return {
    saved_at: data.saved_at,
    fields,
    from_example: sheetFields.filter((field) => from.includes(field)),
    sheet: readSheet(data.sheet),
  };
}

function readFields(data: unknown): Partial<Record<SheetField, string>> {
  if (!isObject(data)) return {};
  return Object.fromEntries(
    sheetFields.flatMap((field) => (typeof data[field] === "string" ? [[field, data[field]]] : [])),
  );
}

function json(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown): string => (typeof value === "string" ? value : "");
const isDate = (value: unknown): value is string =>
  typeof value === "string" && !Number.isNaN(Date.parse(value));
