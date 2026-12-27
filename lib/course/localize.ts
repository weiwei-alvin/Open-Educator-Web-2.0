import { untranslatedMarker } from "../fallback.ts";
import type { Course } from "./types.ts";

export function localizeCourse(course: Course, locale: "zh" | "en"): Course<string> {
  return localize<Course<string>>(course, locale);
}

/**
 * Picks one language throughout bilingual content, so a page never receives the other one.
 * A missing English text becomes the Chinese original plus a visible marker.
 */
export function localize<T>(content: unknown, locale: "zh" | "en"): T {
  return pick(content) as T;

  function pick(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(pick);
    if (value === null || typeof value !== "object") return value;
    if ("zh" in value) {
      const { zh, en } = value as { zh: string; en?: string };
      if (locale === "zh") return zh;
      return en?.trim() ? en : zh + untranslatedMarker;
    }
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, pick(item)]));
  }
}
