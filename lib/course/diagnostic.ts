import { checkState, type Progress } from "./progress.ts";
import { isCheck, type Block, type Unit } from "./types.ts";

/**
 * The M0 diagnostic file, gathered from what the teacher answered in M0.
 * Self-ratings stay self-ratings: nothing here is a formal ability level,
 * and the same file is shown again in M8 so the starting point can be compared.
 */

const focusModules: Record<string, string> = {
  outcomes: "M2",
  understanding: "M3",
  assessment: "M4/M5",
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
      focus: (focusModules[group.id] ?? "").replace("/", locale === "zh" ? "、" : ", "),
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
      { label: "habit-success", value: multiLabels("m0-habit-success").join(locale === "zh" ? "、" : ", ") },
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
