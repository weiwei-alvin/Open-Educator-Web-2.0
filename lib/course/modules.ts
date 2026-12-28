import backwardDesign from "@/content/courses/backward-design.json";
import { defaultLocale, isLocale } from "@/lib/locale";
import { localizeCourse } from "./localize";
import type { Course } from "./types";

/** The 24-hour backward-design course; all nine modules M0-M8 are open. */
export const backwardDesignCourse = backwardDesign as unknown as Course;

export function getModule(moduleId: string, locale: string) {
  const course = localizeCourse(backwardDesignCourse, isLocale(locale) ? locale : defaultLocale);
  const unit = course.units.find(({ id, status }) => id === moduleId && status === "open");
  return unit ? { course, unit, units: course.units.filter(({ status }) => status === "open") } : undefined;
}
