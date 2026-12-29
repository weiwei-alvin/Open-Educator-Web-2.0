import { readdirSync, readFileSync, statSync } from "node:fs";
import { assembleCourse, type CourseManifest, type UnitPart } from "./assemble.ts";
import type { Course } from "./types.ts";

/**
 * Node-side course loading for scripts and tests (FIX-29 split layout).
 * The browser bundle uses the static imports in catalog.ts instead; both go
 * through assembleCourse, so they cannot disagree about the shape.
 */
const coursesRoot = new URL("../../content/courses/", import.meta.url);

export function courseIds(): string[] {
  return readdirSync(coursesRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

/** Every content file of a course, manifest first, with its size in bytes. */
export function courseFiles(id: string): { path: string; bytes: number }[] {
  const manifest = readManifest(id);
  return ["course.json", ...manifest.unitFiles].map((path) => ({
    path: `content/courses/${id}/${path}`,
    bytes: statSync(new URL(`${id}/${path}`, coursesRoot)).size,
  }));
}

function readManifest(id: string): CourseManifest {
  return JSON.parse(readFileSync(new URL(`${id}/course.json`, coursesRoot), "utf8"));
}

export function loadCourse(id: string): Course {
  const manifest = readManifest(id);
  const parts = manifest.unitFiles.map(
    (file) => JSON.parse(readFileSync(new URL(`${id}/${file}`, coursesRoot), "utf8")) as UnitPart,
  );
  return assembleCourse(manifest, parts);
}
