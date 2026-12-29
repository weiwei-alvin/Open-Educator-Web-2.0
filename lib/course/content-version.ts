/**
 * Version of the course content this build ships. Written into backups
 * (FIX-20) so a later restore can tell which content the progress was
 * saved against; bump it whenever block ids change. Activity-id
 * migration itself is FIX-26. Kept apart from the catalog so the site
 * header can read it without bundling every course.
 */
export const CONTENT_VERSION = "2026-12-29";
