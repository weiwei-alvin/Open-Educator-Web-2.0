import { defaultLocale, isLocale } from "@/lib/locale";
import { analysisSource } from "./analysis-report";
import { courses, FLAGSHIP_COURSE_ID } from "./catalog";
import { diagnosticSource } from "./diagnostic";
import { localize } from "./localize";
import type { Course, Unit } from "./types";

/** The 24-hour backward-design course; all nine modules M0-M8 are open. Registered in the catalog (FIX-19). */
export const backwardDesignCourse = courses.find(({ id }) => id === FLAGSHIP_COURSE_ID) as Course;

/** The full localized module, served on demand by the course-units route. */
export function moduleUnit(moduleId: string, locale: string): Unit<string> | undefined {
  const language = isLocale(locale) ? locale : defaultLocale;
  const found = backwardDesignCourse.units.find(
    (unit) => unit.id === moduleId && unit.status === "open",
  );
  return found && localize<Unit<string>>(found, language);
}

/**
 * One module, loaded on its own (FIX-21). The page receives only the first
 * section's content; the remaining sections are fetched from the
 * course-units route when the player mounts. The other modules travel as
 * bare ids (for started/finished marks), the next module as its label and
 * title, and the M0 diagnostic / M1 analysis reports in the slim forms
 * diagnosticSource / analysisSource produce. Returning every unit here is
 * what made each module page carry the whole course.
 */
export function getModule(moduleId: string, locale: string) {
  const language = isLocale(locale) ? locale : defaultLocale;
  const open = backwardDesignCourse.units.filter((unit) => unit.status === "open");
  const index = open.findIndex((unit) => unit.id === moduleId);
  if (index < 0) return undefined;
  const full = localize<Unit<string>>(open[index], language);
  const unit: Unit<string> = {
    ...full,
    steps: full.steps.map((step, stepIndex) => (stepIndex === 0 ? step : { ...step, blocks: [] })),
  };
  const next = open[index + 1];
  return {
    courseId: backwardDesignCourse.id,
    reviewStatus: backwardDesignCourse.reviewStatus,
    unit,
    unitIds: open.map(({ id }) => id),
    next: next
      ? {
          id: next.id,
          label: localize<string>(next.label, language),
          title: localize<string>(next.title, language),
        }
      : undefined,
    /** The M0 diagnostic source, for the M0 and M8 pages. */
    diagnosticUnit:
      moduleId === "m0"
        ? diagnosticSource(full)
        : moduleId === "m8"
          ? diagnosticSource(localize<Unit<string>>(open[0], language))
          : undefined,
    /** The M1 analysis source, for the M1 page. */
    analysisUnit: moduleId === "m1" ? analysisSource(full) : undefined,
  };
}
