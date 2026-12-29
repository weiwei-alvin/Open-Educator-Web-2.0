/**
 * Legacy flagship URLs from before FIX-25, kept working as permanent
 * redirects to the generic routes. next.config.ts serves these (this
 * file has no imports so the config can load it directly); the crawl
 * test proves every destination is a real catalog route.
 */
export const legacyRedirects = [
  {
    source: "/:locale(zh|en)/academy/backward-design",
    destination: "/:locale/courses/backward-design/syllabus",
    permanent: true,
  },
  {
    source: "/:locale(zh|en)/academy/backward-design/:moduleId(m[0-8])",
    destination: "/:locale/courses/backward-design/:moduleId",
    permanent: true,
  },
] as const;
