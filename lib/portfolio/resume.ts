import { courseState, neededUnits, type UnitMark } from "./practice.ts";
import {
  missingFields,
  resolveSheet,
  type ExampleTexts,
  type MicroCourseRecord,
  type Portfolio,
  type SheetField,
} from "./record.ts";

/** Where a returning teacher left off, and what to ask them next. */
export type Resume =
  | { ask: "unit"; record?: MicroCourseRecord; unitId: string }
  | { ask: "sheet"; record?: MicroCourseRecord; missing?: SheetField }
  /** Plan done, no day chosen; the day is still ahead; the day has come; reported; all done. */
  | { ask: "schedule" | "wait" | "compare" | "reflect" | "again"; record: MicroCourseRecord };

/** The record the teacher is working on, or the newest one. */
export const activeRecord = (portfolio: Portfolio): MicroCourseRecord | undefined =>
  portfolio.records.find(({ id }) => id === portfolio.current) ?? portfolio.records.at(-1);

/** `today` is YYYY-MM-DD where the teacher is. */
export function findResume(portfolio: Portfolio, units: UnitMark[], examples: ExampleTexts, today: string): Resume | null {
  const record = activeRecord(portfolio);
  const state = courseState(record, units);
  if (record) {
    if (state === "plan-done") return { ask: "schedule", record };
    if (state === "waiting") return { ask: (record.practice?.lesson_on ?? "") > today ? "wait" : "compare", record };
    if (state === "reported") return { ask: "reflect", record };
    if (state === "reflected") return { ask: "again", record };
  }
  if (state === "not-started") return null;
  const unit = neededUnits(record, units).find(({ finished }) => !finished);
  const writing = record && !record.plan && Object.keys(record.sheet.answers).length > 0;
  if (state === "learning" && unit && !writing) return { ask: "unit", record, unitId: unit.id };
  if (!record) return { ask: "sheet" };
  const [missing] = missingFields(resolveSheet(record.sheet, examples));
  return { ask: "sheet", record, missing };
}
