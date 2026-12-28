/** Follows Chinese text shown on an English page because its translation is missing. */
export const untranslatedMarker = " (Chinese original, translation pending)";

/** Translations may be partial; Chinese is the complete source. */
export type Translation<T> = T extends string
  ? string
  : { readonly [K in keyof T]?: Translation<T[K]> };

/**
 * Fills missing or blank strings with the source text plus a visible marker,
 * so an untranslated string is never blank and never passes as translated.
 */
export function withFallback<T>(source: T, translation: unknown, marker: string): T {
  if (typeof source === "string") {
    const translated = typeof translation === "string" && translation.trim() !== "";
    return (translated ? translation : source + marker) as T;
  }
  if (typeof source !== "object" || source === null) {
    return (translation ?? source) as T;
  }
  const from = (translation ?? {}) as Record<string, unknown>;
  if (Array.isArray(source)) {
    return source.map((item, i) => withFallback(item, from[i], marker)) as T;
  }
  return Object.fromEntries(
    Object.entries(source as object).map(([key, value]) => [
      key,
      withFallback(value, from[key], marker),
    ]),
  ) as T;
}
