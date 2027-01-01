/** Course content as authored. The matching JSON Schema is content/course.schema.json. */
export type Localized = { zh: string; en?: string };

export type ReviewStatus = "draft-pilot" | "community" | "peer-tested" | "verified";

type Of<T extends string, Fields> = { id: string; type: T } & Fields;

/** L is Localized as authored, or string once one language has been picked. */
export type TextVariant = "scene" | "principle" | "demo" | "goal" | "closing" | "note";
export type TextBlock<L> = Of<"text", {
  /** Teaching-widget presentation: scene/principle/demo/goal/closing/note. */
  variant?: TextVariant;
  title?: L;
  /** Optional illustration for a rich-text (圖文) block. */
  image?: { src: string; alt: L; caption?: L };
  highlight?: L;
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

/** One point on one card: a rule, a term, or a worked example. */
/** One further-reading reference per section; folded optional reading, not counted in minutes. */
export type DeepReadBlock<L> = Of<"deep-read", {
  title: L;
  /** `citation` is the original reference, shown as is in both languages. */
  citation: string;
  supports: L;
  url: string;
}>;
export type KnowledgeCardBlock<L> = Of<"knowledge-card", {
  title: L;
  body: L;
  points?: L[];
}>;
/** Recall first, then flip: front is the prompt, back is the answer. */
export type FlipCardBlock<L> = Of<"flip-card", {
  title?: L;
  cards: { id: string; front: L; back: L; hint?: L }[];
}>;
/** Conversation bubbles; speakers alternate sides in order of first appearance. */
export type DialogueBlock<L> = Of<"dialogue", {
  title?: L;
  lines: { id: string; speaker: L; text: L; note?: L }[];
}>;
/** Reveal one step at a time so each action gets full attention. */
export type StepRevealBlock<L> = Of<"step-reveal", {
  title: L;
  items: { id: string; title?: L; body: L }[];
}>;
/** Ordered nodes (stages, weeks, a process); picking a node shows its detail. */
export type TimelineBlock<L> = Of<"timeline", {
  title: L;
  items: { id: string; label: L; title?: L; body: L }[];
}>;
/**
 * Reserved media interface: audio / hotspot image. Content may
 * declare it before assets exist; without `src` the player shows the
 * caption/transcript only and never a fake player.
 */
export type MediaBlock<L> = Of<"media", {
  kind: "audio" | "hotspot";
  title: L;
  src?: string;
  poster?: string;
  caption?: L;
  transcript?: L;
  points?: { id: string; x: number; y: number; label: L; body: L }[];
}>;

/** Student work line by line; each line can carry an authored annotation and the teacher's own note. */
export type AnnotatedAnswerBlock<L> = Of<"annotated-answer", {
  title: L;
  intro?: L;
  lines: { id: string; label?: L; text: L; annotation?: L }[];
  note?: L;
}>;
/** The same task in several versions; switching shows what each version can prove. */
export type VersionTaskBlock<L> = Of<"version-task", {
  title: L;
  versions: { id: string; label: L; body: L; judgment?: L }[];
  note?: L;
}>;
/** A worksheet the teacher marks up and rewrites in place; edits save per field. */
export type EditableWorksheetBlock<L> = Of<"editable-worksheet", {
  title: L;
  intro?: L;
  fields: { id: string; label: L; original: L; hint?: L }[];
  note?: L;
}>;
/** One dot per person; series switch which count is highlighted. */
export type DotPlotBlock<L> = Of<"dot-plot", {
  title: L;
  total: number;
  series: { id: string; label: L; count: number; note?: L }[];
  note?: L;
}>;
/** The same ruler in several subjects; switching subjects swaps the case. */
export type SubjectCaseBlock<L> = Of<"subject-case", {
  title: L;
  columns: [L, L];
  subjects: { id: string; label: L; cells: [L, L] }[];
}>;

/** Shown by its own page, not by the player, so it must be the only block in an open unit. */
export type WorksheetBlock<L> = Of<"worksheet", {
  title: L;
  fields: { id: string; label: L; hint?: L }[];
  /** Field id -> text. The first example is the one a new worksheet starts with. */
  examples?: { id: string; track?: string; label: L; values: Record<string, L> }[];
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
  | MethodCardBlock<L>
  | DeepReadBlock<L>
  | KnowledgeCardBlock<L>
  | FlipCardBlock<L>
  | DialogueBlock<L>
  | StepRevealBlock<L>
  | TimelineBlock<L>
  | MediaBlock<L>
  | AnnotatedAnswerBlock<L>
  | VersionTaskBlock<L>
  | EditableWorksheetBlock<L>
  | DotPlotBlock<L>
  | SubjectCaseBlock<L>;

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
  "deep-read",
  "knowledge-card",
  "flip-card",
  "dialogue",
  "step-reveal",
  "timeline",
  "media",
  "annotated-answer",
  "version-task",
  "editable-worksheet",
  "dot-plot",
  "subject-case",
] satisfies RenderedBlock<unknown>["type"][];

export type Step<L> = { id: string; title: L; /** Suggested minutes for this step, when the module is timed. */ minutes?: number; blocks: Block<L>[] };

/**
 * Extra panels shown after a unit is finished, declared in the course
 * file so the generic unit route needs no per-course code (FIX-25).
 * "diagnostic" reads this unit, "diagnostic-echo", "capstone" and
 * "prepost-contrast" read the whole course, "analysis" reads this unit,
 * and a practice entry links to a catalog course's classroom-practice
 * page (the course's own, for a full course; D-15).
 */
export type AfterFinish =
  | "diagnostic"
  | "diagnostic-echo"
  | "analysis"
  | "capstone"
  | "prepost-contrast"
  | { practiceCourseId: string };

export type Unit<L> = {
  id: string;
  label: L;
  title: L;
  summary: L;
  status: "open" | "coming-soon";
  steps: Step<L>[];
  /** Shown when the unit is finished. Required for open units. */
  closing?: L;
  afterFinish?: AfterFinish[];
};

/** The worksheet of a unit that is one, such as unit 3. */
export function worksheetOf<L>(unit: Unit<L>): WorksheetBlock<L> | undefined {
  const block = unit.steps[0]?.blocks[0];
  return block?.type === "worksheet" ? block : undefined;
}

/** One syllabus row: the unit it describes plus what the syllabus adds. */
export type SyllabusModule<L> = {
  unitId: string;
  hours: number;
  question: L;
  output: L;
  /** When the learning tutor should recommend this module (FIX-25). */
  recommendWhen?: L;
};

/**
 * A course's syllabus page content, carried in the course file itself
 * (FIX-25). The generic syllabus route renders any course that declares
 * one; module names and open/coming-soon state come from the units, so
 * they are never written twice. Only generic labels (start, hours unit,
 * back link) stay in the UI messages.
 */
export type Syllabus<L> = {
  eyebrow: L;
  /** Overrides the review-status tag when the course says more. */
  status?: L;
  intro: L;
  /** One concrete takeaway shown on the first screen. */
  outcome?: L;
  /** Suggested weeks; module count and total hours are computed. */
  weeks?: number;
  /** Short prerequisites / who it is for, shown in the summary. */
  prerequisites?: L;
  facts: { label: L; value: L }[];
  transferHeading: L;
  transfer: L[];
  cloHeading: L;
  cloIntro: L;
  clo: L[];
  modulesHeading: L;
  modulesIntro: L;
  modules: SyllabusModule<L>[];
  moduleGroups?: { heading: L; summary: L; unitIds: string[] }[];
  capstoneHeading?: L;
  capstoneIntro?: L;
  capstone?: L[];
  capstoneLead?: L;
  /** Assessment-evidence disclosure in the full syllabus detail. */
  assessmentHeading?: L;
  assessmentIntro?: L;
  assessment?: L[];
  entriesHeading?: L;
  entriesIntro?: L;
  entries?: {
    name: L;
    detail: L;
    hours: L;
    intent?: L;
    unitId?: string;
    courseId?: string;
  }[];
  /** Start-button label; defaults to the generic UI label. */
  startLabel?: L;
  /** A shorter taster course in the catalog, linked from the entries. */
  taster?: { courseId: string; label: L };
  note?: L;
};

export type Course<L = Localized> = {
  id: string;
  discipline: string;
  tracks?: string[];
  reviewStatus: ReviewStatus;
  title: L;
  intro: L;
  syllabus?: Syllabus<L>;
  units: Unit<L>[];
};
