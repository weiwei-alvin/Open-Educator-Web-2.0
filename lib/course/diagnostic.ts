import { checkState, type Progress } from "./progress.ts";
import { punct } from "../punct.ts";
import { isCheck, type Block, type Unit } from "./types.ts";

/**
 * The M0 diagnostic file, gathered from what the teacher answered in M0.
 * Self-ratings stay self-ratings: nothing here is a formal ability level,
 * and the same file is shown again in M8 so the starting point can be compared.
 */

const focusModules: Record<string, string> = {
  outcomes: "M2",
  understanding: "M3",
  assessment: "M4{join}M5",
  learning: "M6",
  alignment: "M7",
  evaluation: "M8",
};

export type Diagnostic = {
  initialJudgment: string;
  initialReason: string;
  expectation: string;
  habits: { label: string; value: string }[];
  groups: { id: string; label: string; average: number | null; scenario: "correct" | "unclear" | "unanswered"; focus: string }[];
  focus: string[];
  rejudgment: string;
  rejudgmentReason: string;
  project: string[];
  dilemma: string[];
  originalPlan: string;
  hypothesis: string;
  goal: string;
};

export function buildDiagnostic(unit: Unit<string>, progress: Progress, locale = "zh"): Diagnostic {
  const blocks = new Map<string, Block<string>>();
  for (const step of unit.steps) for (const block of step.blocks) blocks.set(block.id, block);

  const choiceLabel = (id: string) => {
    const block = blocks.get(id);
    if (block?.type !== "choice") return "";
    return block.options.find((option) => option.id === progress.choices[id])?.label ?? "";
  };
  const multiLabels = (id: string) => {
    const block = blocks.get(id);
    if (block?.type !== "multi") return [];
    const picked = new Set((progress.choices[id] ?? "").split(","));
    return block.options.filter((option) => picked.has(option.id)).map((option) => option.label);
  };
  const reflection = (id: string) => progress.reflections[id]?.trim() ?? "";

  const scale = blocks.get("m0-self-assessment");
  const groups = (scale?.type === "scale" ? scale.groups : []).map((group) => {
    const values = group.items
      .map((item) => Number(progress.choices[`m0-self-assessment:${item.id}`]))
      .filter((value) => value >= 1);
    const scenario = blocks.get(`m0-scenario-${group.id}`);
    const state = scenario && isCheck(scenario) ? checkState(scenario, progress) : null;
    return {
      id: group.id,
      label: group.label,
      average: values.length ? Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10 : null,
      scenario: (state?.solved ? "correct" : state && (state.tries.length > 0 || state.revealed) ? "unclear" : "unanswered") as
        | "correct"
        | "unclear"
        | "unanswered",
      focus: (focusModules[group.id] ?? "").replace("{join}", punct(locale).join),
    };
  });

  const ranked = [...groups]
    .filter((group) => group.average !== null)
    .sort((a, b) => (a.average ?? 5) - (b.average ?? 5) || (a.scenario === "correct" ? 1 : -1));
  const focus = ranked
    .filter((group, index) => index < 2 || (group.average ?? 5) < 3)
    .slice(0, 3)
    .map((group) => group.focus)
    .filter(Boolean);

  return {
    initialJudgment: choiceLabel("m0-initial-judgment"),
    initialReason: reflection("m0-initial-reason"),
    expectation: reflection("m0-expectation"),
    habits: [
      { label: "habit-start", value: choiceLabel("m0-habit-start") },
      { label: "habit-timing", value: choiceLabel("m0-habit-timing") },
      { label: "habit-success", value: multiLabels("m0-habit-success").join(punct(locale).join) },
    ],
    groups,
    focus: [...new Set(focus)],
    rejudgment: choiceLabel("m0-rejudge"),
    rejudgmentReason: reflection("m0-rejudge-reason"),
    project: [reflection("m0-project-basic"), reflection("m0-project-unit"), choiceLabel("m0-project-kind")].filter(Boolean),
    dilemma: multiLabels("m0-dilemma"),
    originalPlan: reflection("m0-original-plan"),
    hypothesis: reflection("m0-hypothesis"),
    goal: reflection("m0-personal-goal"),
  };
}

/** Blocks buildDiagnostic reads, besides the m0-scenario-* check questions. */
const diagnosticChoiceIds = new Set([
  "m0-initial-judgment",
  "m0-habit-start",
  "m0-habit-timing",
  "m0-habit-success",
  "m0-rejudge",
  "m0-project-kind",
  "m0-dilemma",
]);
const diagnosticReflectionIds = [
  "m0-initial-reason",
  "m0-expectation",
  "m0-rejudge-reason",
  "m0-project-basic",
  "m0-project-unit",
  "m0-original-plan",
  "m0-hypothesis",
  "m0-personal-goal",
];

/**
 * The smallest form of the M0 unit that still produces the same diagnostic:
 * only the blocks buildDiagnostic reads, with prompts, feedback and
 * explanations dropped. The M8 page shows the M0 diagnostic again; sending
 * the whole M0 unit there would put two modules on one page (FIX-21).
 * Reflection blocks stay as bare stubs so parseProgress keeps the writing.
 */
export function diagnosticSource(unit: Unit<string>): Unit<string> {
  const blocks: Block<string>[] = [];
  for (const step of unit.steps) {
    for (const block of step.blocks) {
      if (block.id === "m0-self-assessment" && block.type === "scale") {
        blocks.push({
          id: block.id,
          type: "scale",
          prompt: "",
          note: "",
          // Only the count matters (parseProgress range-checks against it).
          levels: block.levels.map(() => ""),
          groups: block.groups.map((group) => ({
            id: group.id,
            label: group.label,
            items: group.items.map((item) => ({ id: item.id, label: "" })),
          })),
        });
      } else if (
        (diagnosticChoiceIds.has(block.id) || block.id.startsWith("m0-scenario-")) &&
        (block.type === "choice" || block.type === "multi")
      ) {
        // Scenario checks only need ids and the answer; other choices
        // show the picked label in the diagnostic, so theirs stay.
        const scenario = block.id.startsWith("m0-scenario-");
        const options = block.options.map((option) => ({
          id: option.id,
          label: scenario ? "" : option.label,
          feedback: "",
        }));
        blocks.push(
          block.type === "multi"
            ? { id: block.id, type: "multi", prompt: "", options: options.map(({ id, label }) => ({ id, label })) }
            : isCheck(block)
              ? {
                  id: block.id,
                  type: "choice",
                  prompt: "",
                  options,
                  answer: block.answer,
                  concept: "",
                  hint: "",
                  explanation: "",
                }
              : { id: block.id, type: "choice", prompt: "", options },
        );
      }
    }
  }
  for (const id of diagnosticReflectionIds) {
    blocks.push({ id, type: "reflection", prompt: "", hint: "" });
  }
  return {
    id: unit.id,
    label: unit.label,
    title: unit.title,
    summary: "",
    status: unit.status,
    steps: [{ id: "diagnostic", title: "", blocks }],
  };
}
