import { readFileSync } from "node:fs";
import { Ajv } from "ajv";

const schema = JSON.parse(readFileSync(new URL("../../content/story.schema.json", import.meta.url), "utf8"));
const matches = new Ajv({ allErrors: true }).compile(schema);

/** One "location: problem" line per error. A story without consent or an approved text stops the build. */
export function validateStories(data: unknown): string[] {
  if (matches(data)) return [];
  return (matches.errors ?? []).map(
    ({ instancePath, message, params }) =>
      `${instancePath || "(stories)"}: ${message}${params.additionalProperty ? ` "${params.additionalProperty}"` : ""}`,
  );
}
