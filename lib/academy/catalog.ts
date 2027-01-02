/**
 * Three-tier L3 planning catalog (ACAD-04): content/catalog.json aligned
 * with lib/academy/registry.ts. Planned entries are honest planning data —
 * never presented as open or expert-reviewed. Disciplines whose research
 * is not settled yet (C01–C12, HUM-01, STEM-01) carry no modules at all
 * rather than invented module or course names.
 *
 * Relative imports only so both Next.js and `node --test` can load this file.
 */
import { DISCIPLINES, getDiscipline, type DisciplineDef, type Layer } from "./registry.ts";

export type CatalogStatus = "open" | "partially-open" | "planned";

export type CatalogCourse = {
  id: string;
  title: string;
  titleEn: string;
  competency: string;
  description: string;
  prerequisite: string;
  suggested: string;
  status: CatalogStatus;
};

export type CatalogModule = {
  title: string;
  titleEn: string;
  status: CatalogStatus;
  courses: CatalogCourse[];
};

export type CatalogDiscipline = {
  disciplineCode: string;
  number: string;
  name: string;
  domain: string;
  code: string;
  layer: Layer;
  status: CatalogStatus;
  modules: CatalogModule[];
};

export type CatalogPath = {
  title: string;
  titleEn: string;
  steps: string[];
  courseIds: string[];
};

export type AcademyCatalog = {
  version: string;
  note?: string;
  paths: CatalogPath[];
  disciplines: CatalogDiscipline[];
};

const STATUSES: readonly string[] = ["open", "partially-open", "planned"];

/**
 * Validate the planning catalog against the registry: every discipline
 * code is known, every layer matches the registry exactly (zero drift),
 * statuses are honest, ids are unique, and every path step resolves.
 * Works for future subjects (e.g. HIST-01) with no schema-logic change:
 * register the discipline, then add its catalog entry.
 */
export function validateCatalog(
  catalog: AcademyCatalog,
  disciplines: readonly DisciplineDef[] = DISCIPLINES,
): string[] {
  const errors: string[] = [];
  const seenCodes = new Set<string>();
  const courseIds = new Set<string>();

  for (const entry of catalog.disciplines) {
    const code = entry.disciplineCode;
    if (seenCodes.has(code)) errors.push(`catalog: duplicate disciplineCode "${code}"`);
    seenCodes.add(code);
    const registered = getDiscipline(code, disciplines);
    if (!registered) {
      errors.push(`catalog: disciplineCode "${code}" is not in the academy registry`);
      continue;
    }
    if (entry.layer !== registered.layer) {
      errors.push(
        `catalog: ${code} layer "${entry.layer}" drifts from registry layer "${registered.layer}"`,
      );
    }
    if (!STATUSES.includes(entry.status)) {
      errors.push(`catalog: ${code} has unknown status "${entry.status}"`);
    }
    for (const topicModule of entry.modules) {
      if (!STATUSES.includes(topicModule.status)) {
        errors.push(`catalog: ${code} module "${topicModule.title}" has unknown status "${topicModule.status}"`);
      }
      for (const course of topicModule.courses) {
        if (courseIds.has(course.id)) errors.push(`catalog: duplicate course id "${course.id}"`);
        courseIds.add(course.id);
        if (!STATUSES.includes(course.status)) {
          errors.push(`catalog: course ${course.id} has unknown status "${course.status}"`);
        }
        if (course.status === "open" && entry.status === "planned") {
          errors.push(`catalog: course ${course.id} is open but discipline ${code} is planned`);
        }
        if (course.status === "open" && topicModule.status === "planned") {
          errors.push(
            `catalog: course ${course.id} is open but module "${topicModule.title}" is planned`,
          );
        }
      }
    }
  }

  const hasCjk = (text: string) => /[\u3400-\u9fff]/.test(text);
  for (const entry of catalog.disciplines) {
    for (const topicModule of entry.modules) {
      if (!topicModule.titleEn || hasCjk(topicModule.titleEn)) {
        errors.push(`catalog: module "${topicModule.title}" is missing an English title`);
      }
      for (const course of topicModule.courses) {
        if (!course.titleEn || hasCjk(course.titleEn)) {
          errors.push(`catalog: course ${course.id} is missing an English title`);
        }
      }
    }
  }
  for (const path of catalog.paths) {
    if (!path.titleEn || hasCjk(path.titleEn)) {
      errors.push(`catalog: path "${path.title}" is missing an English title`);
    }
    for (const id of path.courseIds) {
      if (!courseIds.has(id)) errors.push(`catalog: path "${path.title}" references unknown course "${id}"`);
    }
    if (path.steps.length !== path.courseIds.length) {
      errors.push(
        `catalog: path "${path.title}" has ${path.steps.length} steps for ${path.courseIds.length} courseIds`,
      );
    }
  }
  return errors;
}

export function catalogDiscipline(
  catalog: AcademyCatalog,
  code: string,
): CatalogDiscipline | undefined {
  return catalog.disciplines.find((entry) => entry.disciplineCode === code);
}
