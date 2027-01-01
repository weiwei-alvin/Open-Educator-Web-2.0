import { readFileSync } from "node:fs";
import { Ajv, type ErrorObject } from "ajv";
import {
  DISCIPLINES,
  TRACKS,
  getTrack,
  isKnownDiscipline,
  type DisciplineDef,
  type TrackDef,
} from "../academy/registry.ts";
import { defaultSheet, ownFields, sheetFields } from "../portfolio/record.ts";
import { TRIES_BEFORE_REVEAL } from "./progress.ts";
import { renderedTypes, worksheetOf, type Block, type Course, type Localized, type WorksheetBlock } from "./types.ts";

export type ValidationRegistry = {
  disciplines?: readonly DisciplineDef[];
  tracks?: readonly TrackDef[];
};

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
export function validateCourse(data: unknown, registry?: ValidationRegistry): string[] {
  if (!matchesSchema(data)) {
    return (matchesSchema.errors ?? []).map(
      (error) => `${location(error) || "(course)"}: ${error.message}`,
    );
  }
  return [
    ...placeholderErrors(data),
    ...referenceErrors(data as Course, registry),
    ...repeatedFeedbackErrors(data as Course),
  ];
}

/**
 * FIX-15: the same feedback/explanation sentence may appear at most three
 * times in a course (per language). Past that it is a generic filler the
 * teacher stops reading; rewrite it for the question it sits on.
 */
export const MAX_REPEATED_FEEDBACK = 3;

function repeatedFeedbackErrors(course: Course): string[] {
  const seen = new Map<string, string[]>();
  const note = (text: Localized | undefined, at: string) => {
    if (!text) return;
    for (const lang of ["zh", "en"] as const) {
      const value = text[lang]?.trim();
      if (!value) continue;
      const key = `${lang}\0${value}`;
      seen.set(key, [...(seen.get(key) ?? []), at]);
    }
  };
  course.units.forEach((unit, u) => {
    unit.steps.forEach((step, s) => {
      step.blocks.forEach((block, b) => {
        const at = `units[${u}].steps[${s}].blocks[${b}]`;
        if (block.type === "choice") {
          note(block.explanation, `${at}.explanation`);
          block.options.forEach((option, o) => note(option.feedback, `${at}.options[${o}].feedback`));
        } else if (block.type === "sort") {
          block.items.forEach((item, i) => note(item.feedback, `${at}.items[${i}].feedback`));
        }
      });
    });
  });
  return [...seen.entries()]
    .filter(([, places]) => places.length > MAX_REPEATED_FEEDBACK)
    .map(([key, places]) => {
      const [lang, text] = key.split("\0");
      return `${places[0]}: repeated feedback (${lang}) ${places.length} times, at most ${MAX_REPEATED_FEEDBACK} allowed: "${text}" (${places.join(", ")})`;
    });
}

/** Placeholder text must never ship: an example or term left as "see the English version" is a hole in the lesson. */
const placeholders = /見英文版|英文例句見|英文詞見|\bTODO\b|\bTBD\b|Lorem ipsum/i;

function placeholderErrors(value: unknown, path = ""): string[] {
  if (typeof value === "string") {
    return placeholders.test(value) ? [`${path || "(course)"}: placeholder text "${value.match(placeholders)?.[0]}"`] : [];
  }
  if (Array.isArray(value)) return value.flatMap((item, i) => placeholderErrors(item, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => placeholderErrors(item, path ? `${path}.${key}` : key));
  }
  return [];
}

/** Rules a schema cannot express: unique ids, valid links between blocks, showable content. */
function referenceErrors(course: Course, registry?: ValidationRegistry): string[] {
  const errors: string[] = [];
  const unitIds = new Set<string>();
  const disciplines = registry?.disciplines ?? DISCIPLINES;
  const tracks = registry?.tracks ?? TRACKS;

  if (!isKnownDiscipline(course.discipline, disciplines)) {
    errors.push(`discipline: unknown discipline "${course.discipline}"`);
  }
  course.tracks?.forEach((trackId, i) => {
    if (!getTrack(trackId, tracks)) {
      errors.push(`tracks[${i}]: unknown track "${trackId}"`);
    }
  });

  // The syllabus page joins its rows to units by id (FIX-25): a row that
  // names no unit, or names one twice, would render a nameless module.
  const syllabusUnitIds = new Set<string>();
  course.syllabus?.modules.forEach((mod, i) => {
    if (!course.units.some(({ id }) => id === mod.unitId)) {
      errors.push(`syllabus.modules[${i}].unitId: no such unit "${mod.unitId}"`);
    }
    if (syllabusUnitIds.has(mod.unitId)) {
      errors.push(`syllabus.modules[${i}].unitId: duplicate unit "${mod.unitId}"`);
    }
    syllabusUnitIds.add(mod.unitId);
  });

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
        if (unit.status === "open" && block.type === "worksheet" && worksheetOf(unit)) {
          if (s > 0 || b > 0 || step.blocks.length > 1 || unit.steps.length > 1) {
            errors.push(`${here}: a worksheet must be the only block in its unit`);
          }
          errors.push(...worksheetErrors(block, here, tracks));
        } else if (unit.status === "open" && !renderedTypes.includes(block.type)) {
          errors.push(`${here}.type: the player cannot show "${block.type}" yet`);
        }
        if (block.type === "choice") {
          const ids = block.options.map((option) => option.id);
          ids.forEach((id, o) => {
            if (ids.indexOf(id) !== o) errors.push(`${here}.options[${o}].id: duplicate id "${id}"`);
          });
          if (block.answer !== undefined && !ids.includes(block.answer)) {
            errors.push(`${here}.answer: no such option "${block.answer}"`);
          }
          if (block.answer !== undefined && ids.length <= TRIES_BEFORE_REVEAL + 1) {
            errors.push(`${here}.options: a check question needs at least ${TRIES_BEFORE_REVEAL + 2} options, so the hints do not leave only the answer`);
          }
        }
        if (block.type === "scale" || block.type === "multi" || block.type === "sort") {
          const ids =
            block.type === "scale"
              ? block.groups.flatMap((group) => [group.id, ...group.items.map((item) => item.id)])
              : block.type === "multi"
                ? block.options.map((option) => option.id)
                : [...block.categories.map((category) => category.id), ...block.items.map((item) => item.id)];
          ids.forEach((id, o) => {
            if (ids.indexOf(id) !== o) errors.push(`${here}: duplicate id "${id}"`);
          });
          if (block.type === "sort") {
            for (const item of block.items) {
              if (!block.categories.some((category) => category.id === item.answer)) {
                errors.push(`${here}.items.${item.id}.answer: no such category "${item.answer}"`);
              }
            }
          }
        }
        {
          const items: { id: string }[] | undefined =
            block.type === "flip-card" ? block.cards
            : block.type === "dialogue" || block.type === "annotated-answer" ? block.lines
            : block.type === "step-reveal" || block.type === "timeline" ? block.items
            : block.type === "media" ? (block.points ?? [])
            : block.type === "version-task" ? block.versions
            : block.type === "editable-worksheet" ? block.fields
            : block.type === "dot-plot" ? block.series
            : block.type === "subject-case" ? block.subjects
            : undefined;
          if (items) {
            const ids = items.map((item) => item.id);
            ids.forEach((id, i) => {
              if (ids.indexOf(id) !== i) errors.push(`${here}: duplicate id "${id}"`);
            });
          }
        }
        if (block.type === "dot-plot") {
          for (const item of block.series) {
            if (item.count > block.total) errors.push(`${here}.series.${item.id}.count: ${item.count} exceeds total ${block.total}`);
          }
        }
        if (block.type === "glossary") {
          const ids = block.terms.map((term) => term.id);
          ids.forEach((id, o) => {
            if (ids.indexOf(id) !== o) errors.push(`${here}.terms[${o}].id: duplicate id "${id}"`);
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

/** The worksheet page saves these exact fields, so content and code must agree. */
function worksheetErrors(
  block: WorksheetBlock<Localized>,
  at: string,
  tracks: readonly TrackDef[],
): string[] {
  const errors: string[] = [];
  const ids = block.fields.map(({ id }) => id);
  if (ids.join() !== sheetFields.join()) {
    errors.push(`${at}.fields: must be ${sheetFields.join(", ")}, in this order`);
  }
  const examples = block.examples ?? [];
  if (!examples.some(({ id }) => id === defaultSheet.example)) {
    errors.push(`${at}.examples: needs "${defaultSheet.example}", which a new worksheet starts with`);
  }
  examples.forEach(({ id, track, values }, e) => {
    if (examples.findIndex((other) => other.id === id) !== e) {
      errors.push(`${at}.examples[${e}].id: duplicate id "${id}"`);
    }
    if (track !== undefined && !getTrack(track, tracks)) {
      errors.push(`${at}.examples[${e}].track: unknown track "${track}"`);
    }
    for (const field of sheetFields) {
      if (!values[field] && !ownFields.includes(field)) {
        errors.push(`${at}.examples[${e}].values.${field}: is missing`);
      }
    }
    for (const field of Object.keys(values)) {
      if (!ids.includes(field)) errors.push(`${at}.examples[${e}].values.${field}: no such field`);
    }
  });
  return errors;
}
