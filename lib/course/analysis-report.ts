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

/**
 * The smallest form of the M1 unit that still produces the same report:
 * the three multi blocks whose labels are read, plus bare reflection
 * stubs so parseProgress keeps the writing. The module page sends only
 * the first section up front (FIX-21), so the report cannot rely on the
 * player's unit being complete.
 */
export function analysisSource(unit: Unit<string>): Unit<string> {
  const multiIds = new Set(["m1-trap-checklist", "m1-report-part-c", "m1-report-self-check"]);
  const reflectionIds = [
    "m1-exit-ticket",
    "m1-alignment-analysis",
    "m1-three-minute-1",
    "m1-three-minute-2",
    "m1-three-minute-3",
    "m1-report-part-a",
    "m1-report-part-b",
    "m1-report-part-d",
  ];
  const blocks = unit.steps
    .flatMap((step) => step.blocks)
    .filter((block) => block.type === "multi" && multiIds.has(block.id))
    .map((block) =>
      block.type === "multi"
        ? { id: block.id, type: "multi" as const, prompt: "", options: block.options }
        : block,
    );
  return {
    id: unit.id,
    label: unit.label,
    title: unit.title,
    summary: "",
    status: unit.status,
    steps: [
      {
        id: "analysis",
        title: "",
        blocks: [
          ...blocks,
          ...reflectionIds.map((id) => ({ id, type: "reflection" as const, prompt: "", hint: "" })),
        ],
      },
    ],
  };
}
