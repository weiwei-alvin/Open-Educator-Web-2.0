/**
 * Generic course routing (FIX-25): every course page is derived from the
 * catalog, so a new course goes live by registering its file in
 * lib/course/catalog.ts — no route code changes. The page components
 * under app/[locale]/courses/ and the course-units route are thin shells
 * over these pure functions, which the tests exercise with a fixture
 * course that exists only in the test.
 */
import { getPublicTracks, type TrackDef } from "../academy/registry.ts";
import { analysisSource } from "./analysis-report.ts";
import { diagnosticSource } from "./diagnostic.ts";
import { postItemId, preItemId, prePostConstructs, prePostSource } from "./prepost.ts";
import { localize } from "./localize.ts";
import { punct } from "../punct.ts";
import { worksheetOf, type Course, type Syllabus, type Unit } from "./types.ts";

export const courseHref = (locale: string, courseId: string) =>
  `/${locale}/courses/${courseId}`;
export const syllabusHref = (locale: string, courseId: string) =>
  `${courseHref(locale, courseId)}/syllabus`;
export const unitHref = (locale: string, courseId: string, unitId: string) =>
  `${courseHref(locale, courseId)}/${unitId}`;
export const practiceHref = (locale: string, courseId: string) =>
  `${courseHref(locale, courseId)}/practice`;

export type CourseHintKind = "full" | "micro" | "general";
export type CourseHint = { purpose: string; next: string };
export type CourseHintMessages = {
  course: CourseHint;
  courseFull: CourseHint;
  courseMicro: CourseHint;
};

/** Classify a course's landing hint from structure, never by courseId. */
export function courseHintKind(course: Pick<Course, "syllabus" | "units">): CourseHintKind {
  if (course.syllabus) return "full";
  if (course.units.some((unit) => Boolean(worksheetOf(unit)))) return "micro";
  return "general";
}

export function resolveCourseHint(kind: CourseHintKind, hints: CourseHintMessages): CourseHint {
  if (kind === "full") return hints.courseFull;
  if (kind === "micro") return hints.courseMicro;
  return hints.course;
}

/** Accept only non-default public tracks or the "core" common-core view. */
export function normalizeAcademyTrack(
  track: string | null | undefined,
  publicTracks: readonly TrackDef[] = getPublicTracks(),
): string | undefined {
  if (!track) return undefined;
  const defaultTrack = publicTracks[0]?.id;
  if (track === defaultTrack) return undefined;
  if (track === "core" || publicTracks.some((item) => item.id === track)) {
    return track;
  }
  return undefined;
}

export function academyHref(
  locale: string,
  track?: string | null,
  publicTracks?: readonly TrackDef[],
): string {
  const valid = normalizeAcademyTrack(track, publicTracks);
  return valid ? `/${locale}/academy?track=${encodeURIComponent(valid)}` : `/${locale}/academy`;
}

export function withTrackQuery(
  href: string,
  track?: string | null,
  publicTracks?: readonly TrackDef[],
): string {
  const valid = normalizeAcademyTrack(track, publicTracks);
  if (!valid) return href;
  return `${href}${href.includes("?") ? "&" : "?"}track=${encodeURIComponent(valid)}`;
}

/** Static params for /[locale]/courses/[courseId]. */
export const courseParams = (catalog: Course[]) =>
  catalog.map(({ id }) => ({ courseId: id }));

/** Static params for the syllabus page; only courses declaring one get it. */
export const syllabusParams = (catalog: Course[]) =>
  catalog.filter((course) => course.syllabus).map(({ id }) => ({ courseId: id }));

/**
 * Which courses get a practice page (D-15): a worksheet course practices
 * from its saved plan, a full course with a syllabus practices its own
 * redesigned unit. Anything else has nothing to take into the classroom yet.
 */
export const hasPractice = (course: Course) => {
  const open = openUnits(course);
  return open.length > 0 && (open.some((unit) => worksheetOf(unit)) || Boolean(course.syllabus));
};

/** Static params for the practice page. */
export const practiceParams = (catalog: Course[]) =>
  catalog.filter(hasPractice).map(({ id }) => ({ courseId: id }));

/** Static params for the unit page; only open units get a page. */
export const unitParams = (catalog: Course[]) =>
  catalog.flatMap(({ id, units }) =>
    units
      .filter((unit) => unit.status === "open")
      .map((unit) => ({ courseId: id, unitId: unit.id })),
  );

/** Static params for the on-demand unit-content route, per language. */
export const unitContentParams = (catalog: Course[], locales: readonly string[]) =>
  unitParams(catalog).flatMap((params) =>
    locales.map((locale) => ({ ...params, locale })),
  );

const openUnits = (course: Course) => course.units.filter(({ status }) => status === "open");

/** One open unit in one language, for the course-units route. */
export function localizedUnit(
  course: Course | undefined,
  unitId: string,
  locale: "zh" | "en",
): Unit<string> | undefined {
  const found = course && openUnits(course).find((unit) => unit.id === unitId);
  return found && localize<Unit<string>>(found, locale);
}

/**
 * Everything the generic unit page needs, for any catalog course.
 * The unit travels slim (FIX-21): only the first section's content is in
 * the page, the rest is fetched from the course-units route on mount.
 * Worksheet units are shown by their own page and travel whole.
 * After-finish panels come from the unit's own declaration; the
 * diagnostic echo reads the course's first open unit.
 */
export function unitPageData(course: Course, unitId: string, locale: "zh" | "en") {
  const open = openUnits(course);
  const index = open.findIndex((unit) => unit.id === unitId);
  if (index < 0) return undefined;
  const full = localize<Unit<string>>(open[index], locale);
  const worksheet = worksheetOf(full);
  const unit: Unit<string> = worksheet
    ? full
    : {
        ...full,
        steps: full.steps.map((step, stepIndex) =>
          stepIndex === 0 ? step : { ...step, blocks: [] },
        ),
      };
  const afterFinish = full.afterFinish ?? [];
  const next = open[index + 1];
  return {
    courseId: course.id,
    reviewStatus: course.reviewStatus,
    hasSyllabus: Boolean(course.syllabus),
    unit,
    worksheet,
    /** Open non-worksheet units, for progress marks and the worksheet. */
    unitIds: open.filter((item) => !worksheetOf(item)).map(({ id }) => id),
    /** The same units as bare metadata (no step content), for the worksheet page. */
    units: open
      .filter((item) => !worksheetOf(item))
      .map((item) => ({ ...localize<Unit<string>>(item, locale), steps: [] })),
    next: next
      ? {
          id: next.id,
          label: localize<string>(next.label, locale),
          title: localize<string>(next.title, locale),
        }
      : undefined,
    afterFinish,
    diagnosticUnit: afterFinish.includes("diagnostic")
      ? diagnosticSource(full)
      : afterFinish.includes("diagnostic-echo")
        ? diagnosticSource(localize<Unit<string>>(open[0], locale))
        : undefined,
    analysisUnit: afterFinish.includes("analysis") ? analysisSource(full) : undefined,
    /** Slim M0/M8 pair for the pre/post contrast; this unit is the post side (D-15). */
    prePost: afterFinish.includes("prepost-contrast")
      ? {
          preUnit: prePostSource(localize<Unit<string>>(open[0], locale), prePostConstructs.map(preItemId)),
          postUnit: prePostSource(full, prePostConstructs.map(postItemId)),
        }
      : undefined,
  };
}

/**
 * Everything the generic course landing page needs, without shipping
 * unit step content: title, intro, and unit metadata only.
 */
export function coursePageData(course: Course, locale: "zh" | "en") {
  const units = course.units.map((unit) => ({
    id: unit.id,
    label: localize<string>(unit.label, locale),
    title: localize<string>(unit.title, locale),
    summary: localize<string>(unit.summary, locale),
    status: unit.status,
  }));
  return {
    courseId: course.id,
    title: localize<string>(course.title, locale),
    intro: localize<string>(course.intro, locale),
    reviewStatus: course.reviewStatus,
    hasSyllabus: Boolean(course.syllabus),
    hintKind: courseHintKind(course),
    unitsHeading: course.syllabus
      ? localize<string>(course.syllabus.modulesHeading, locale)
      : undefined,
    firstOpenUnitId: units.find(({ status }) => status === "open")?.id,
    units,
  };
}

export type SyllabusModuleView = {
  unitId: string;
  /** Unit label as authored, e.g. 模組 M0. */
  label: string;
  name: string;
  hours: number;
  question: string;
  output: string;
  open: boolean;
};

/**
 * The syllabus page's view model: course-file syllabus joined with the
 * units it describes, so names and open state have a single source.
 * Returns undefined for a course without a syllabus.
 */
export function syllabusView(course: Course, locale: "zh" | "en") {
  if (!course.syllabus) return undefined;
  const syllabus = localize<Syllabus<string>>(course.syllabus, locale);
  const modules: SyllabusModuleView[] = syllabus.modules.map((mod) => {
    const unit = course.units.find(({ id }) => id === mod.unitId);
    return {
      unitId: mod.unitId,
      label: unit ? localize<string>(unit.label, locale) : mod.unitId,
      name: unit ? localize<string>(unit.title, locale) : mod.unitId,
      hours: mod.hours,
      question: mod.question,
      output: mod.output,
      open: unit?.status === "open",
    };
  });
  const firstOpen = openUnits(course)[0];
  return {
    courseId: course.id,
    title: localize<string>(course.title, locale),
    reviewStatus: course.reviewStatus,
    syllabus,
    modules,
    firstOpenUnitId: firstOpen?.id,
  };
}

/**
 * Breadcrumb labels for every catalog course and unit, built on the
 * server so a new course names itself in the breadcrumbs with no
 * message-file edit. Unit ids are expected unique across the catalog;
 * if two courses reuse one, the later course's label wins.
 */
export function courseCrumbLabels(
  catalog: Course[],
  locale: "zh" | "en",
): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const course of catalog) {
    labels[course.id] = localize<string>(course.title, locale);
    for (const unit of course.units) {
      labels[unit.id] =
        `${localize<string>(unit.label, locale)}${punct(locale).colon}${localize<string>(unit.title, locale)}`;
    }
  }
  return labels;
}

export { legacyRedirects } from "./legacy-redirects.ts";
