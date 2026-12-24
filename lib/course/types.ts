/** Course content as authored. The matching JSON Schema is content/course.schema.json. */
export type Localized = { zh: string; en?: string };

export type ReviewStatus = "draft-pilot" | "community" | "peer-tested" | "verified";

type Of<T extends string, Fields> = { id: string; type: T } & Fields;

/** L is Localized as authored, or string once one language has been picked. */
export type TextBlock<L> = Of<"text", {
  body?: L;
  /** Shows a different text for each option the teacher picked in an earlier choice. */
  byChoice?: { choice: string; options: Record<string, L> };
}>;
export type CaseBlock<L> = Of<"case", {
  body: L[];
  figures: { value: string; label: L }[];
  /** Says where the figures come from. */
  dataNote: L;
}>;
export type ChoiceBlock<L> = Of<"choice", {
  prompt: L;
  options: { id: string; label: L; feedback: L }[];
}>;
export type CompareBlock<L> = Of<"compare", {
  title: L;
  columns: [L, L];
  rows: {
    label: L;
    /** `sample` is English being taught, shown as is in both languages. */
    cells: [CompareCell<L>, CompareCell<L>];
  }[];
}>;
export type CompareCell<L> = { text: L; sample?: string; mismatch?: boolean };
export type ReflectionBlock<L> = Of<"reflection", { prompt: L; hint: L }>;

/** Defined for later tickets; the player cannot show these yet. */
type FutureBlock<L> =
  | Of<"worksheet", { title: L; fields: { id: string; label: L; hint?: L }[] }>
  | Of<"rubric", { title: L; criteria: { id: string; label: L; levels: L[] }[] }>
  | Of<"experiment", { title: L; steps: L[] }>
  | Of<"transfer", { prompt: L; context: L }>
  | Of<"reference", { title: L; source: L; licence: L; url?: string }>
  | Of<"knowledge-node", { nodeId: string; title: L }>;

export type RenderedBlock<L> =
  | TextBlock<L>
  | CaseBlock<L>
  | ChoiceBlock<L>
  | CompareBlock<L>
  | ReflectionBlock<L>;

export type Block<L> = RenderedBlock<L> | FutureBlock<L>;

export const renderedTypes: readonly string[] = [
  "text",
  "case",
  "choice",
  "compare",
  "reflection",
] satisfies RenderedBlock<unknown>["type"][];

export type Step<L> = { id: string; title: L; blocks: Block<L>[] };

export type Unit<L> = {
  id: string;
  label: L;
  title: L;
  summary: L;
  status: "open" | "coming-soon";
  steps: Step<L>[];
  /** Shown when the unit is finished. Required for open units. */
  closing?: L;
};

export type Course<L = Localized> = {
  id: string;
  discipline: string;
  reviewStatus: ReviewStatus;
  title: L;
  intro: L;
  units: Unit<L>[];
};
