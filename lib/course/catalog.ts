import teachingPresentPerfect from "@/content/courses/teaching-present-perfect.json";
import { defaultLocale, isLocale } from "@/lib/locale";
import { localizeCourse } from "./localize";
import type { Course } from "./types";

// The JSON is checked against its schema by scripts/check-content.ts before each build.
export const courses = [teachingPresentPerfect as unknown as Course];

export function getCourse(id: string, locale: string): Course<string> | undefined {
  const course = courses.find((item) => item.id === id);
  return course && localizeCourse(course, isLocale(locale) ? locale : defaultLocale);
}
