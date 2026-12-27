import type { Progress } from "../course/progress.ts";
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
  | { ask: "unit"; record?: MicroCourseRecord }
  | { ask: "sheet"; record?: MicroCourseRecord; missing?: SheetField }
  | { ask: "compare"; record: MicroCourseRecord };

export function findResume(portfolio: Portfolio, unit: Progress, examples: ExampleTexts): Resume | null {
  const record =
    portfolio.records.find(({ id }) => id === portfolio.current) ?? portfolio.records.at(-1);
  if (record?.plan) return { ask: "compare", record };
  const unitStarted = unit.reached > 0 || Object.keys(unit.choices).length > 0;
  if (!record) {
    if (unit.finished) return { ask: "sheet" };
    return unitStarted ? { ask: "unit" } : null;
  }
  if (!unit.finished && Object.keys(record.sheet.answers).length === 0) return { ask: "unit", record };
  const [missing] = missingFields(resolveSheet(record.sheet, examples));
  return { ask: "sheet", record, missing };
}
