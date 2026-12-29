/**
 * Version of the course content this build ships. Written into backups
 * (FIX-20) and stamped onto every saved progress (FIX-26) so a later
 * load can tell which content the progress was saved against; bump it
 * whenever step or block ids change. Position itself is carried by
 * activity id (see migrateProgress in progress.ts), so a version bump
 * alone never moves a teacher. Kept apart from the catalog so the site
 * header can read it without bundling every course.
 */
export const CONTENT_VERSION = "2026-12-29";
