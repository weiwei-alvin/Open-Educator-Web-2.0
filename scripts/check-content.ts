import { readdirSync, readFileSync } from "node:fs";
import { validateCourse } from "../lib/course/validate.ts";
import { validateStories } from "../lib/story/validate.ts";

/** Runs before every build: invalid course content stops the build and names the location. */
const folder = new URL("../content/courses/", import.meta.url);
const files = readdirSync(folder).filter((file) => file.endsWith(".json"));
let failed = files.length === 0;
if (failed) console.error("content/courses: no course files found");

for (const file of files) {
  let errors: string[];
  try {
    const course = JSON.parse(readFileSync(new URL(file, folder), "utf8"));
    errors = validateCourse(course);
    if (errors.length === 0 && course.id !== file.replace(/\.json$/, "")) {
      errors = [`id: must match the file name, found "${course.id}"`];
    }
  } catch (error) {
    errors = [String(error)];
  }
  for (const error of errors) console.error(`content/courses/${file} ${error}`);
  if (errors.length > 0) failed = true;
  else console.log(`content/courses/${file} is valid`);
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
