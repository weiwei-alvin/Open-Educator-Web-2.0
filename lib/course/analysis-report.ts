import type { Progress } from "./progress.ts";
import type { Unit } from "./types.ts";

/**
 * The M1 problem analysis report, gathered from what the teacher answered in M1.
 * Deterministic gathering only; nothing here is generated or scored.
 */
export type AnalysisReport = {
  exitTicket: string;
  traps: string[];
  alignment: string;
  threeMinute: string[];
  partA: string;
  partB: string;
  partC: string[];
  partD: string;
  selfCheck: string[];
  selfCheckTotal: number;
};

function multiLabels(unit: Unit<string>, progress: Progress, blockId: string): string[] {
  const block = unit.steps.flatMap((step) => step.blocks).find((candidate) => candidate.id === blockId);
  if (block?.type !== "multi") return [];
  const picked = new Set((progress.choices[blockId] ?? "").split(",").filter(Boolean));
  return block.options.filter((option) => picked.has(option.id)).map((option) => option.label);
}

export function buildAnalysisReport(unit: Unit<string>, progress: Progress): AnalysisReport {
  const reflection = (id: string) => progress.reflections[id]?.trim() ?? "";
  const selfCheckBlock = unit.steps
    .flatMap((step) => step.blocks)
    .find((block) => block.id === "m1-report-self-check");
  return {
    exitTicket: reflection("m1-exit-ticket"),
    traps: multiLabels(unit, progress, "m1-trap-checklist"),
    alignment: reflection("m1-alignment-analysis"),
    threeMinute: [reflection("m1-three-minute-1"), reflection("m1-three-minute-2"), reflection("m1-three-minute-3")],
    partA: reflection("m1-report-part-a"),
    partB: reflection("m1-report-part-b"),
    partC: multiLabels(unit, progress, "m1-report-part-c"),
    partD: reflection("m1-report-part-d"),
    selfCheck: multiLabels(unit, progress, "m1-report-self-check"),
    selfCheckTotal: selfCheckBlock?.type === "multi" ? selfCheckBlock.options.length : 0,
  };
}
