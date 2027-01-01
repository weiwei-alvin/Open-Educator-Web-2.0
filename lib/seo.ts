/**
 * Share previews and the sitemap (sitemap.xml, robots.txt, Open Graph).
 * Pure functions over the catalog, so a new course or round is listed
 * without touching this file.
 */
import type { Metadata } from "next";
import { courseHref, courseParams, syllabusHref, syllabusParams, unitHref, unitParams } from "./course/routes.ts";
import type { Course } from "./course/types.ts";
import { defaultLocale, htmlLang, locales, toLocale, type Locale } from "./locale.ts";

/** The public site. Changing domain means changing this one line. */
export const siteUrl = "https://open-educator-web-2-0.pages.dev";

const ogLocale: Record<Locale, string> = { zh: "zh_TW", en: "en_US" };

/** hreflang map for one page; `path` has no locale prefix ("" is the home page). */
export const languageAlternates = (path: string): Record<string, string> => ({
  ...Object.fromEntries(locales.map((locale) => [htmlLang[locale], `${siteUrl}/${locale}${path}`])),
  "x-default": `${siteUrl}/${defaultLocale}${path}`,
});

type PageSeo = {
  locale: string;
  /** Path after the locale, e.g. "/academy"; "" for the home page. */
  path: string;
  siteName: string;
  title: string | undefined;
  description: string | undefined;
  /** Use the title as is, without the "| site name" suffix. */
  absoluteTitle?: boolean;
  /** Personal pages (own records, account): keep out of search indexes. */
  noIndex?: boolean;
};

/**
 * Next replaces a parent's openGraph object instead of merging it, so
 * every page builds the whole block here rather than adding a title.
 */
export function pageMetadata({ locale: segment, path, siteName, title, description, absoluteTitle, noIndex }: PageSeo): Metadata {
  const locale = toLocale(segment);
  const url = `${siteUrl}/${locale}${path}`;
  const image = { url: `${siteUrl}/og/${locale}.png`, width: 1200, height: 630, alt: siteName };
  return {
    title: absoluteTitle && title ? { absolute: title } : title,
    description,
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName,
      title: title ?? siteName,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => ogLocale[item]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: title ?? siteName, description, images: [image] },
  };
}

/**
 * Locale-free paths for the sitemap. Pages that only show the reader's
 * own records (portfolio, pathway, practice, round report) are left out:
 * to anyone arriving from a search they are empty.
 */
export function publicPaths(catalog: Course[], roundIds: string[], hasStory: boolean): string[] {
  const bare = (href: string) => href.slice(1);
  return [
    "",
    "/academy",
    ...courseParams(catalog).map(({ courseId }) => bare(courseHref("", courseId))),
    ...syllabusParams(catalog).map(({ courseId }) => bare(syllabusHref("", courseId))),
    ...unitParams(catalog).map(({ courseId, unitId }) => bare(unitHref("", courseId, unitId))),
    "/micro-course",
    ...(hasStory ? ["/micro-course/story"] : []),
    "/studio",
    ...roundIds.map((id) => `/studio/${id}`),
    "/community",
    "/library",
    "/about",
    "/help",
    "/feedback",
  ];
}
