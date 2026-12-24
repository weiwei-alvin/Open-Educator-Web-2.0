import { readFileSync } from "node:fs";
import { Ajv, type ErrorObject } from "ajv";
import { renderedTypes, type Block, type Course, type Localized } from "./types.ts";

const schema = JSON.parse(
  readFileSync(new URL("../../content/course.schema.json", import.meta.url), "utf8"),
);
const matchesSchema = new Ajv({ allErrors: true, discriminator: true }).compile(schema);

/** /units/0/steps/1 -> units[0].steps[1] */
function location(error: ErrorObject): string {
  const missing = error.keyword === "required" ? `/${error.params.missingProperty}` : "";
  const extra = error.keyword === "additionalProperties" ? `/${error.params.additionalProperty}` : "";
  return (error.instancePath + missing + extra)
    .replace(/\/(\d+)(?=\/|$)/g, "[$1]")
    .replace(/^\//, "")
    .replaceAll("/", ".");
}

/** Returns one "location: problem" line per error; an empty list means the course is valid. */
export function validateCourse(data: unknown): string[] {
  if (!matchesSchema(data)) {
    return (matchesSchema.errors ?? []).map(
      (error) => `${location(error) || "(course)"}: ${error.message}`,
    );
  }
  return referenceErrors(data as Course);
}

/** Rules a schema cannot express: unique ids, valid links between blocks, showable content. */
function referenceErrors(course: Course): string[] {
  const errors: string[] = [];
  const unitIds = new Set<string>();

  course.units.forEach((unit, u) => {
    const at = `units[${u}]`;
    if (unitIds.has(unit.id)) errors.push(`${at}.id: duplicate id "${unit.id}"`);
    unitIds.add(unit.id);
    if (unit.status === "open" && unit.steps.length === 0) {
      errors.push(`${at}.steps: an open unit needs at least one step`);
    }

    if (unit.status === "open" && !unit.closing) {
      errors.push(`${at}.closing: an open unit needs a closing text`);
    }

    const stepIds = new Set<string>();
    const seen = new Map<string, Block<Localized>>();
    unit.steps.forEach((step, s) => {
      if (stepIds.has(step.id)) errors.push(`${at}.steps[${s}].id: duplicate id "${step.id}"`);
      stepIds.add(step.id);
      step.blocks.forEach((block, b) => {
        const here = `${at}.steps[${s}].blocks[${b}]`;
        if (seen.has(block.id)) errors.push(`${here}.id: duplicate id "${block.id}"`);
        if (unit.status === "open" && !renderedTypes.includes(block.type)) {
          errors.push(`${here}.type: the player cannot show "${block.type}" yet`);
        }
        if (block.type === "choice") {
          const ids = block.options.map((option) => option.id);
          ids.forEach((id, o) => {
            if (ids.indexOf(id) !== o) errors.push(`${here}.options[${o}].id: duplicate id "${id}"`);
          });
        }
        if (block.type === "text" && block.byChoice) {
          const { choice, options } = block.byChoice;
          const target = seen.get(choice);
          if (target?.type !== "choice") {
            errors.push(`${here}.byChoice.choice: no earlier choice "${choice}"`);
          } else {
            const ids = target.options.map((option) => option.id);
            for (const id of ids) {
              if (!(id in options)) errors.push(`${here}.byChoice.options.${id}: is missing`);
            }
            for (const id of Object.keys(options)) {
              if (!ids.includes(id)) errors.push(`${here}.byChoice.options.${id}: no such option`);
            }
          }
        }
        seen.set(block.id, block);
      });
    });
  });
  return errors;
}
