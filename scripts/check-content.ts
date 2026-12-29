import { readFileSync } from "node:fs";
import { lintCourse } from "../lib/course/content-lint.ts";
import { courseFiles, courseIds, loadCourse } from "../lib/course/load.ts";
import { validateCourse } from "../lib/course/validate.ts";
import { validateStories } from "../lib/story/validate.ts";

/**
 * Runs before every build: invalid course content stops the build and names
 * the location. FIX-29 adds the per-file size cap and the content lint
 * (placeholder text, duplicated feedback, undefined codes, case-data drift).
 */
const MAX_FILE_BYTES = 100_000;
let failed = false;

for (const id of courseIds()) {
  const errors: string[] = [];
  try {
    for (const file of courseFiles(id)) {
      if (file.bytes >= MAX_FILE_BYTES) {
        errors.push(`${file.path}: ${file.bytes} bytes, must stay under ${MAX_FILE_BYTES}`);
      }
    }
    const course = loadCourse(id);
    if (course.id !== id) errors.push(`id: must match the folder name, found "${course.id}"`);
    errors.push(...validateCourse(course), ...lintCourse(course));
  } catch (error) {
    errors.push(String(error));
  }
  for (const error of errors) console.error(`content/courses/${id} ${error}`);
  if (errors.length > 0) failed = true;
  else console.log(`content/courses/${id} is valid`);
}
if (courseIds().length === 0) {
  console.error("content/courses: no course folders found");
  failed = true;
}

let storyErrors: string[];
try {
  storyErrors = validateStories(JSON.parse(readFileSync(new URL("../content/stories.json", import.meta.url), "utf8")));
} catch (error) {
  storyErrors = [String(error)];
}
for (const error of storyErrors) console.error(`content/stories.json ${error}`);
if (storyErrors.length > 0) failed = true;
else console.log("content/stories.json is valid");

process.exit(failed ? 1 : 0);
