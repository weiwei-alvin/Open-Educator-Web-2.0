export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

export const htmlLang: Record<Locale, string> = { zh: "zh-Hant", en: "en" };

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export const toLocale = (value: string): Locale => (isLocale(value) ? value : defaultLocale);

/** Same page in another language: /zh/academy -> /en/academy */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  return "/" + [target, ...segments].join("/");
}
