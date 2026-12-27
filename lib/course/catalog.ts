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

/** The first course's opening unit and its worksheet, which the portfolio reads together. */
export function firstCoursePart(segment: string) {
  const locale = isLocale(segment) ? segment : defaultLocale;
  const course = getCourse(courses[0].id, locale);
  const unit = course?.units[0];
  const sheetUnit = course?.units.find((item) => item.status === "open" && worksheetOf(item));
  const block = sheetUnit && worksheetOf(sheetUnit);
  return course && unit && sheetUnit && block
    ? { locale, courseId: course.id, unit, sheetUnitId: sheetUnit.id, block }
    : undefined;
}
