import type { Course, Localized, Unit } from "./types.ts";

/**
 * FIX-29: a course on disk is one folder per course, one file per module
 * (content/courses/<id>/course.json + units/<unit>.json), each under 100 KB.
 * A module too large for one file is split into parts that share the unit id;
 * later parts carry only `id` and the remaining `steps`, and assembly joins
 * the steps back in file order. Unit, step and block ids never change, so
 * saved answers keep pointing at the same blocks.
 */
export type CourseManifest<L = Localized> = Omit<Course<L>, "units"> & {
  /** Unit files in reading order, relative to the course folder. */
  unitFiles: string[];
};

export type UnitPart<L = Localized> = Unit<L> | { id: string; steps: Unit<L>["steps"] };

export function assembleCourse<L = Localized>(
  manifest: CourseManifest<L>,
  parts: UnitPart<L>[],
): Course<L> {
  const { unitFiles, ...meta } = manifest;
  if (unitFiles.length !== parts.length) {
    throw new Error(`${manifest.id}: ${unitFiles.length} unit files listed, ${parts.length} given`);
  }
  const units: Unit<L>[] = [];
  for (const part of parts) {
    const previous = units.at(-1);
    if (previous && previous.id === part.id) {
      previous.steps = [...previous.steps, ...part.steps];
    } else if ("label" in part) {
      units.push({ ...part, steps: [...part.steps] });
    } else {
      throw new Error(`${manifest.id}: unit part "${part.id}" has no unit before it to join`);
    }
  }
  return { ...meta, units };
}
