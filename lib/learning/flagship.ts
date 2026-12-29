/**
 * The flagship backward-design course as My Learning and the portfolio
 * show it (FIX-19): M0-M8 progress and the ten capstone pieces, worked
 * out from the same saved progress the module player writes. Nothing
 * here is stored; finishing a module is reflected as soon as the saved
 * progress changes, because both pages read the browser store live.
 */
import { buildCapstone, type PieceState } from "../course/capstone.ts";
import type { Progress } from "../course/progress.ts";
import type { Course, Unit } from "../course/types.ts";

export type ModuleStatus = "not-started" | "started" | "done";

export type ModuleState = {
  unit: Unit<string>;
  status: ModuleStatus;
  /** Step being shown, 0-based; only meaningful while started. */
  step: number;
  steps: number;
  finishedAt?: string;
  /** Reflection fields with writing in them: the module's work so far. */
  written: number;
};

export type Flagship = {
  modules: ModuleState[];
  done: number;
  total: number;
  /** First module not finished yet, or null when M0-M8 are all done. */
  next: ModuleState | null;
  /** True once the teacher has touched any module. */
  started: boolean;
  /** The ten capstone pieces gathered from M0-M8 writing. */
  works: PieceState[];
  worksWritten: number;
};

const touched = (progress: Progress) =>
  progress.finished ||
  progress.reached > 0 ||
  Object.keys(progress.choices).length > 0 ||
  Object.values(progress.reflections).some((text) => text.trim());

export function flagshipState(course: Course<string>, progress: Record<string, Progress>): Flagship {
  const modules = course.units
    .filter(({ status }) => status === "open")
    .map((unit): ModuleState => {
      const saved = progress[unit.id];
      return {
        unit,
        status: saved?.finished ? "done" : saved && touched(saved) ? "started" : "not-started",
        step: saved?.step ?? 0,
        steps: unit.steps.length,
        finishedAt: saved?.finishedAt,
        written: saved ? Object.values(saved.reflections).filter((text) => text.trim()).length : 0,
      };
    });
  const works = buildCapstone(progress);
  return {
    modules,
    done: modules.filter(({ status }) => status === "done").length,
    total: modules.length,
    next: modules.find(({ status }) => status !== "done") ?? null,
    started: modules.some(({ status }) => status !== "not-started"),
    works,
    worksWritten: works.filter(({ status }) => status === "draft").length,
  };
}
