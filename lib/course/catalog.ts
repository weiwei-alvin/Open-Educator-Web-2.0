import backwardDesign from "@/content/courses/backward-design.json";
import teachingPresentPerfect from "@/content/courses/teaching-present-perfect.json";
import { defaultLocale, isLocale } from "@/lib/locale";
import { localizeCourse } from "./localize";
import { worksheetOf, type Course } from "./types";

export { CONTENT_VERSION } from "./content-version";

/** The flagship course: registered here like every other course (FIX-19). */
export const FLAGSHIP_COURSE_ID = "backward-design";

/**
 * The catalog (FIX-25): registering a course here is the whole launch
 * step. Add its file under content/courses/, import it, and add it to
 * this list — the landing, syllabus (when the file declares one), unit,
 * practice and unit-content routes, the Academy listing and the
 * breadcrumbs are all derived from this list (lib/course/routes.ts).
 * The JSON is checked against its schema by scripts/check-content.ts
 * before each build. The micro-course stays first: firstCoursePart and
 * the worksheet flow read courses[0].
 */
export const courses = [teachingPresentPerfect, backwardDesign] as unknown as Course[];

export function getCourse(id: string, locale: string): Course<string> | undefined {
  const course = courses.find((item) => item.id === id);
  return course && localizeCourse(course, isLocale(locale) ? locale : defaultLocale);
}

/** The flagship backward-design course, M0-M8, in the reader's language. */
export function flagshipCourse(locale: string): Course<string> {
  const course = getCourse(FLAGSHIP_COURSE_ID, locale);
  if (!course) throw new Error(`catalog is missing ${FLAGSHIP_COURSE_ID}`);
  return course;
}

/** A course's open units and its worksheet, which the portfolio and the classroom try read together. */
export function coursePart(courseId: string, segment: string) {
  const locale = isLocale(segment) ? segment : defaultLocale;
  const course = getCourse(courseId, locale);
  const open = course?.units.filter(({ status }) => status === "open") ?? [];
  const units = open.filter((unit) => !worksheetOf(unit));
  const sheetUnit = open.find(worksheetOf);
  const block = sheetUnit && worksheetOf(sheetUnit);
  return units.length > 0 && sheetUnit && block
    ? { locale, courseId, unit: units[0], units, sheetUnitId: sheetUnit.id, block }
    : undefined;
}

export const firstCoursePart = (segment: string) => coursePart(courses[0].id, segment);
