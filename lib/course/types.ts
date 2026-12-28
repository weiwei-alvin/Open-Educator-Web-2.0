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
} & Partial<CheckFields<L>>>;
/** A choice with these has a right answer. For a wrong option, `feedback` is the tutor's first hint. */
type CheckFields<L> = {
  /** Option id. */
  answer: string;
  /** What the question checks, counted as understood once it is answered correctly. */
  concept: L;
  /** Added from the second wrong answer on. Must not give the answer away. */
  hint: L;
  /** Shown after the right answer, or when the teacher asks to see it. */
  explanation: L;
};
export type CheckBlock<L> = Of<"choice", { prompt: L; options: ChoiceBlock<L>["options"] } & CheckFields<L>>;
export const isCheck = <L>(block: Block<L>): block is CheckBlock<L> => block.type === "choice" && block.answer !== undefined;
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
/** Self-rating items in groups; each item is answered on the same levels. Answers are kept per item, never as a level. */
export type ScaleBlock<L> = Of<"scale", {
  prompt: L;
  note?: L;
  levels: L[];
  groups: { id: string; label: L; items: { id: string; label: L }[] }[];
}>;
/** Pick any number; the picks are kept together. */
export type MultiBlock<L> = Of<"multi", {
  prompt: L;
  options: { id: string; label: L }[];
}>;
/** Put each item in a category by picking, not dragging, so it works with a keyboard and on a phone. */
export type SortBlock<L> = Of<"sort", {
  prompt: L;
  categories: { id: string; label: L }[];
  items: { id: string; label: L; answer: string; feedback: L }[];
}>;
/** Expandable term cards; `term` is the English term, shown as is in both languages. */
export type GlossaryBlock<L> = Of<"glossary", {
  title: L;
  note?: L;
  terms: { id: string; term: string; name: L; plain: L; example?: L; confusion?: L; later?: L }[];
}>;
/** SPEC §5.5: a method without a source does not go into a course. */
export type MethodCardBlock<L> = Of<"method-card", {
  name: L;
  how: L[];
  why: L;
  /** `citation` is the original reference, shown as is in both languages. */
  sources: { citation: string; supports: L; url?: string }[];
  when: L[];
  notWhen: L[];
}>;

/** Shown by its own page, not by the player, so it must be the only block in an open unit. */
export type WorksheetBlock<L> = Of<"worksheet", {
  title: L;
  fields: { id: string; label: L; hint?: L }[];
  /** Field id -> text. The first example is the one a new worksheet starts with. */
  examples?: { id: string; label: L; values: Record<string, L> }[];
}>;

/** Defined for later tickets; the player cannot show these yet. */
type FutureBlock<L> =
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
  | ReflectionBlock<L>
  | ScaleBlock<L>
  | MultiBlock<L>
  | SortBlock<L>
  | GlossaryBlock<L>
  | MethodCardBlock<L>;

export type Block<L> = RenderedBlock<L> | WorksheetBlock<L> | FutureBlock<L>;

export const renderedTypes: readonly string[] = [
  "text",
  "case",
  "choice",
  "compare",
  "reflection",
  "scale",
  "multi",
  "sort",
  "glossary",
  "method-card",
] satisfies RenderedBlock<unknown>["type"][];

export type Step<L> = { id: string; title: L; /** Suggested minutes for this step, when the module is timed. */ minutes?: number; blocks: Block<L>[] };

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

/** The worksheet of a unit that is one, such as unit 3. */
export function worksheetOf<L>(unit: Unit<L>): WorksheetBlock<L> | undefined {
  const block = unit.steps[0]?.blocks[0];
  return block?.type === "worksheet" ? block : undefined;
}

export type Course<L = Localized> = {
  id: string;
  discipline: string;
  reviewStatus: ReviewStatus;
  title: L;
  intro: L;
  units: Unit<L>[];
};
