import type { MetadataRoute } from "next";
import { courses } from "@/lib/course/catalog";
import { rounds } from "@/lib/experiment/round";
import { locales } from "@/lib/locale";
import { languageAlternates, publicPaths, siteUrl } from "@/lib/seo";
import { getStory } from "@/lib/story/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const roundIds = rounds.map(({ id }) => id);
  return locales.flatMap((locale) =>
    publicPaths(courses, roundIds, Boolean(getStory(locale))).map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}

export const dynamic = "force-static";
