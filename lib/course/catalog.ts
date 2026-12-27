import teachingPresentPerfect from "@/content/courses/teaching-present-perfect.json";
import { defaultLocale, isLocale } from "@/lib/locale";
import { localizeCourse } from "./localize";
import { worksheetOf, type Course } from "./types";

// The JSON is checked against its schema by scripts/check-content.ts before each build.
export const courses = [teachingPresentPerfect as unknown as Course];

export function getCourse(id: string, locale: string): Course<string> | undefined {
  const course = courses.find((item) => item.id === id);
  return course && localizeCourse(course, isLocale(locale) ? locale : defaultLocale);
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
