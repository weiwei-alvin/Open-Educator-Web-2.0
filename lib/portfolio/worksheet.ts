import type { WorksheetBlock } from "../course/types.ts";
import { isFromExample, resolveSheet, sheetFields, type ExampleTexts, type Sheet } from "./record.ts";

export function examplesOf(block: WorksheetBlock<string>): ExampleTexts {
  return Object.fromEntries((block.examples ?? []).map(({ id, values }) => [id, values]));
}

/** The plan as the worksheet shows it now, saved or not. */
export function planNow(sheet: Sheet, examples: ExampleTexts) {
  return {
    fields: resolveSheet(sheet, examples),
    from_example: sheetFields.filter((field) => isFromExample(sheet, field, examples)),
  };
}
