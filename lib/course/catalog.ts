import bdManifest from "@/content/courses/backward-design/course.json";
import bdM0 from "@/content/courses/backward-design/units/m0.json";
import bdM0Part2 from "@/content/courses/backward-design/units/m0.part2.json";
import bdM1 from "@/content/courses/backward-design/units/m1.json";
import bdM1Part4 from "@/content/courses/backward-design/units/m1.part4.json";
import bdM1Part2 from "@/content/courses/backward-design/units/m1.part2.json";
import bdM1Part3 from "@/content/courses/backward-design/units/m1.part3.json";
import bdM2 from "@/content/courses/backward-design/units/m2.json";
import bdM2Part3 from "@/content/courses/backward-design/units/m2.part3.json";
import bdM2Part2 from "@/content/courses/backward-design/units/m2.part2.json";
import bdM2Part4 from "@/content/courses/backward-design/units/m2.part4.json";
import bdM3 from "@/content/courses/backward-design/units/m3.json";
import bdM3Part2 from "@/content/courses/backward-design/units/m3.part2.json";
import bdM4 from "@/content/courses/backward-design/units/m4.json";
import bdM4Part2 from "@/content/courses/backward-design/units/m4.part2.json";
import bdM5 from "@/content/courses/backward-design/units/m5.json";
import bdM5Part2 from "@/content/courses/backward-design/units/m5.part2.json";
import bdM5Part3 from "@/content/courses/backward-design/units/m5.part3.json";
import bdM6 from "@/content/courses/backward-design/units/m6.json";
import bdM6Part2 from "@/content/courses/backward-design/units/m6.part2.json";
import bdM6Part3 from "@/content/courses/backward-design/units/m6.part3.json";
import bdM7 from "@/content/courses/backward-design/units/m7.json";
import bdM7Part2 from "@/content/courses/backward-design/units/m7.part2.json";
import bdM7Part3 from "@/content/courses/backward-design/units/m7.part3.json";
import bdM8 from "@/content/courses/backward-design/units/m8.json";
import bdM8Part2 from "@/content/courses/backward-design/units/m8.part2.json";
import bdM8Part3 from "@/content/courses/backward-design/units/m8.part3.json";
import ppManifest from "@/content/courses/teaching-present-perfect/course.json";
import ppUnit1 from "@/content/courses/teaching-present-perfect/units/unit-1.json";
import ppUnit2 from "@/content/courses/teaching-present-perfect/units/unit-2.json";
import ppUnit3 from "@/content/courses/teaching-present-perfect/units/unit-3.json";
import { defaultLocale, isLocale } from "@/lib/locale";
import { assembleCourse, type CourseManifest, type UnitPart } from "./assemble";
import { localizeCourse } from "./localize";
import { worksheetOf, type Course } from "./types";

export { CONTENT_VERSION } from "./content-version";

/** The flagship course: registered here like every other course (FIX-19). */
export const FLAGSHIP_COURSE_ID = "backward-design";

/**
 * The catalog (FIX-25): registering a course here is the whole launch
 * step. Add its folder under content/courses/ (FIX-29: course.json
 * manifest plus one file per module, each under 100 KB), import the
 * manifest and unit files, assemble them, and add the course to this
 * list — the landing, syllabus (when the manifest declares one), unit,
 * practice and unit-content routes, the Academy listing and the
 * breadcrumbs are all derived from this list (lib/course/routes.ts).
 * The JSON is checked against its schema and linted by
 * scripts/check-content.ts before each build. The micro-course stays
 * first: firstCoursePart and the worksheet flow read courses[0].
 */
const assemble = (manifest: unknown, parts: unknown[]) =>
  assembleCourse(manifest as CourseManifest, parts as UnitPart[]);
export const courses: Course[] = [
  assemble(ppManifest, [ppUnit1, ppUnit2, ppUnit3]),
  assemble(bdManifest, [bdM0, bdM0Part2, bdM1, bdM1Part4, bdM1Part2, bdM1Part3, bdM2, bdM2Part3, bdM2Part2, bdM2Part4, bdM3, bdM3Part2, bdM4, bdM4Part2, bdM5, bdM5Part2, bdM5Part3, bdM6, bdM6Part2, bdM6Part3, bdM7, bdM7Part2, bdM7Part3, bdM8, bdM8Part2, bdM8Part3]),
];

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

/**
 * What a course's practice page needs (D-15). A worksheet course practices
 * from its saved plan; a full course with a syllabus practices its own
 * redesigned unit, so it needs every open module (for progress marks and
 * the capstone pieces gathered from saved writing) and no worksheet.
 */
export function practicePart(courseId: string, segment: string) {
  const sheet = coursePart(courseId, segment);
  if (sheet) return { kind: "worksheet" as const, ...sheet };
  const locale = isLocale(segment) ? segment : defaultLocale;
  const course = getCourse(courseId, locale);
  const units = course?.units.filter(({ status }) => status === "open") ?? [];
  return course?.syllabus && units.length > 0
    ? { kind: "course" as const, locale, courseId, title: course.title, units }
    : undefined;
}
