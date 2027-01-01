import { paragraphs } from "./paragraphs.ts";

/**
 * D-14 cognitive-load governance. Long teaching text keeps a core part
 * visible and folds the rest into extended reading, so a section opens
 * with one thing to read instead of a wall. Nothing is cut: the folded
 * paragraphs render inside a <details> the teacher opens by hand.
 */
export const CORE_CHARS = 420;
export const FOLD_OVER_CHARS = 900;

export function splitExtended(body: string | undefined): { core: string[]; extended: string[] } {
  const all = paragraphs(body);
  const total = all.reduce((sum, paragraph) => sum + paragraph.length, 0);
  if (total <= FOLD_OVER_CHARS || all.length < 2) return { core: all, extended: [] };
  const core: string[] = [];
  let chars = 0;
  for (const paragraph of all) {
    if (core.length > 0 && chars >= CORE_CHARS) break;
    core.push(paragraph);
    chars += paragraph.length;
  }
  const extended = all.slice(core.length);
  return extended.length ? { core, extended } : { core: all, extended: [] };
}

/**
 * Planned minutes per step, re-estimated from content (D-14): reading
 * load from the Chinese text length plus a fixed allowance per
 * interactive block. Folded supplementary blocks (method cards,
 * glossary, deep-read) are optional extended reading and do not count. The raw
 * estimate is then scaled inside each module so module totals stay at
 * the planned workload (24 hours for the whole course, including
 * offline practice); the per-step split follows the content instead
 * of round numbers. These are planned estimates, not measured times —
 * recalibrate against pilot timings (D-12) when they exist.
 */
const ACTIVITY_MINUTES: Record<string, number> = {
  reflection: 2,
  choice: 1,
  compare: 1.5,
  multi: 1.5,
  sort: 2.5,
  scale: 4,
  case: 1,
  "knowledge-card": 0.5,
  "flip-card": 1.5,
  dialogue: 1,
  "step-reveal": 1.5,
  timeline: 1,
  media: 1,
  "annotated-answer": 2,
  "version-task": 1.5,
  "editable-worksheet": 2.5,
  "dot-plot": 1,
  "subject-case": 1.5,
};

function zhChars(value: unknown): number {
  if (Array.isArray(value)) return value.reduce<number>((sum, item) => sum + zhChars(item), 0);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.zh === "string") return (record.zh.match(/[一-鿿]/g) ?? []).length;
    return Object.values(record).reduce<number>((sum, item) => sum + zhChars(item), 0);
  }
  return 0;
}

export function stepWeight(blocks: { type: string }[]): number {
  let weight = 0;
  for (const block of blocks) {
    if (block.type === "method-card" || block.type === "glossary" || block.type === "deep-read") continue;
    weight += zhChars(block) / 300 + (ACTIVITY_MINUTES[block.type] ?? 0);
  }
  return weight;
}

/** Split a module's planned minutes across steps by weight (largest remainder, min 5). */
export function distributeMinutes(weights: number[], total: number): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((weight) => Math.max(5, (weight / sum) * total));
  const minutes = raw.map(Math.floor);
  let left = total - minutes.reduce((a, b) => a + b, 0);
  const order = raw
    .map((value, index) => ({ index, frac: value - Math.floor(value) }))
    .sort((a, b) => b.frac - a.frac);
  for (let i = 0; left > 0; i = (i + 1) % order.length, left--) minutes[order[i].index]++;
  for (let i = order.length - 1; left < 0; i = (i - 1 + order.length) % order.length, left++) {
    if (minutes[order[i].index] > 5) minutes[order[i].index]--;
  }
  return minutes;
}
