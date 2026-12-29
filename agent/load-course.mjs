// FIX-29 split layout for the plain-JS agent side: read a course folder
// (course.json manifest + one file per module) and join unit parts that
// share an id, mirroring lib/course/assemble.ts.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function loadCourse(id) {
  const folder = path.join(ROOT, "content/courses", id);
  const { unitFiles, ...meta } = JSON.parse(readFileSync(path.join(folder, "course.json"), "utf8"));
  const units = [];
  for (const file of unitFiles) {
    const part = JSON.parse(readFileSync(path.join(folder, file), "utf8"));
    const previous = units.at(-1);
    if (previous && previous.id === part.id) previous.steps.push(...part.steps);
    else units.push(part);
  }
  return { ...meta, units };
}
