import type { Progress } from "./progress.ts";
import { isCheck, type Block, type CheckBlock, type Unit } from "./types.ts";

/**
 * The M0 -> M8 scenario contrast (D-15): six M0 diagnostic items and their
 * parallel M8 Form B items, paired by construct. The items are parallel by
 * design (same construct, same option structure, different surface story)
 * and have not been calibrated by piloting, so equivalence is not claimed.
 * What is compared is the teacher's first judgement on each item: check
 * questions let a teacher retry until correct, so the last answer would
 * always look the same. No total is computed; each construct stands alone.
 */
export const prePostConstructs = [
  "outcomes",
  "understanding",
  "assessment",
  "learning",
  "alignment",
  "evaluation",
] as const;
export type PrePostConstruct = (typeof prePostConstructs)[number];

export const preItemId = (construct: PrePostConstruct) => `m0-scenario-${construct}`;
export const postItemId = (construct: PrePostConstruct) => `m8-posttest-b-${construct}`;

export type PrePostSide = {
  /** The option first handed in, as its label; "" when unanswered. */
  firstLabel: string;
  /** Whether that first judgement matches the item's explanation. */
  aligned: boolean | null;
};

export type PrePostRow = {
  construct: PrePostConstruct;
  concept: string;
  pre: PrePostSide;
  post: PrePostSide;
};

function checkBlocks(unit: Unit<string>): Map<string, CheckBlock<string>> {
  const blocks = new Map<string, CheckBlock<string>>();
  for (const step of unit.steps) {
    for (const block of step.blocks) if (isCheck(block)) blocks.set(block.id, block);
  }
  return blocks;
}

function side(block: CheckBlock<string> | undefined, progress: Progress): PrePostSide {
  const first = block ? progress.tries?.[block.id]?.[0] : undefined;
  if (!block || !first) return { firstLabel: "", aligned: null };
  return {
    firstLabel: block.options.find((option) => option.id === first)?.label ?? "",
    aligned: first === block.answer,
  };
}

/** Six rows in construct order, from the teacher's own M0 and M8 answers. */
export function buildPrePost(
  preUnit: Unit<string>,
  preProgress: Progress,
  postUnit: Unit<string>,
  postProgress: Progress,
): PrePostRow[] {
  const pre = checkBlocks(preUnit);
  const post = checkBlocks(postUnit);
  return prePostConstructs.map((construct) => {
    const preBlock = pre.get(preItemId(construct));
    const postBlock = post.get(postItemId(construct));
    return {
      construct,
      concept: postBlock?.concept ?? preBlock?.concept ?? construct,
      pre: side(preBlock, preProgress),
      post: side(postBlock, postProgress),
    };
  });
}

/**
 * The smallest form of the two units that still produces the same contrast:
 * only the twelve paired items, prompts, hints and explanations dropped,
 * option labels kept because the panel shows the teacher's own picks.
 * Sending both whole modules to the M8 page would break FIX-21.
 */
export function prePostSource(unit: Unit<string>, ids: readonly string[]): Unit<string> {
  const wanted = new Set(ids);
  const blocks: Block<string>[] = [];
  for (const step of unit.steps) {
    for (const block of step.blocks) {
      if (wanted.has(block.id) && isCheck(block)) {
        blocks.push({
          id: block.id,
          type: "choice",
          prompt: "",
          options: block.options.map((option) => ({ id: option.id, label: option.label, feedback: "" })),
          answer: block.answer,
          concept: block.concept,
          hint: "",
          explanation: "",
        });
      }
    }
  }
  return { id: unit.id, label: unit.label, title: unit.title, summary: "", status: unit.status, steps: [{ id: "prepost", title: "", blocks }] };
}
