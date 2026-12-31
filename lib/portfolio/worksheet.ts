import type { WorksheetBlock } from "../course/types.ts";
import {
  defaultSheet,
  isFromExample,
  resolveSheet,
  sheetFields,
  type ExampleTexts,
  type MicroCourseRecord,
  type Sheet,
} from "./record.ts";

export type WorksheetExampleRef = { id: string; track?: string };

export function examplesOf(block: WorksheetBlock<string>): ExampleTexts {
  return Object.fromEntries((block.examples ?? []).map(({ id, values }) => [id, values]));
}

/** Prefer matching track, then an untagged universal example, then the first example. */
export function pickDefaultExample(
  examples: readonly WorksheetExampleRef[] | undefined,
  track?: string | null,
): string | null {
  if (!examples || examples.length === 0) return null;
  if (track) {
    const matched = examples.find((item) => item.track === track);
    if (matched) return matched.id;
  }
  const universal = examples.find((item) => !item.track);
  return (universal ?? examples[0]).id;
}

export function initialSheetForTrack(
  block: Pick<WorksheetBlock<string>, "examples">,
  track?: string | null,
): Sheet {
  return { ...defaultSheet, example: pickDefaultExample(block.examples, track) };
}

/** Never overwrite a teacher's existing saved or draft sheet when ?track= changes. */
export function activeSheetForTrack(
  record: Pick<MicroCourseRecord, "sheet"> | undefined,
  block: Pick<WorksheetBlock<string>, "examples">,
  track?: string | null,
): Sheet {
  return record ? record.sheet : initialSheetForTrack(block, track);
}

/** The plan as the worksheet shows it now, saved or not. */
export function planNow(sheet: Sheet, examples: ExampleTexts) {
  return {
    fields: resolveSheet(sheet, examples),
    from_example: sheetFields.filter((field) => isFromExample(sheet, field, examples)),
  };
}
