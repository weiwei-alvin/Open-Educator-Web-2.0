import type { WorksheetBlock } from "../course/types.ts";
import { reportFacts, type ReportFact, type ReportNames } from "../experiment/facts.ts";
import type { Messages } from "../i18n.ts";
import { shownReport, type ExperimentRecord } from "./experiment.ts";
import { sheetFields, type MicroCourseRecord, type Portfolio, type SheetField } from "./record.ts";

export type ExportLabels = {
  portfolioTitle: string;
  planTitle: string;
  /** Printed under the title of a plan the teacher has not confirmed. */
  draft: string;
  saved: string;
  started: string;
  difficulty: string;
  evidence: string;
  hypothesis: string;
  hypothesisNote: { agent: string; scripted: string; edited: string };
  support: string;
  counter: string;
  missing: string;
  fromExample: string;
  blank: string;
  progress: string;
  exportedAt: string;
  /** "：" or ": " */
  colon: string;
};

export type ProgressLine = { title: string; status: string; notes: { prompt: string; text: string }[] };

/** Keeps the teacher's line breaks, and stops a leading # from becoming a heading. */
const body = (text: string) => text.trim().replace(/^(#+\s)/gm, "\\$1").replace(/\r?\n/g, "  \n");
const oneLine = (text: string) => text.trim().replace(/\s+/g, " ");

type PlanText = { fields: Record<SheetField, string>; from_example: readonly SheetField[] };

function planSections(plan: PlanText, block: WorksheetBlock<string>, labels: ExportLabels, level: string): string[] {
  return sheetFields.flatMap((field) => {
    const label = block.fields.find(({ id }) => id === field)?.label ?? field;
    const mark = plan.from_example.includes(field) ? ` (${labels.fromExample})` : "";
    return [`${level} ${label}${mark}`, body(plan.fields[field]) || labels.blank];
  });
}

function background(record: Pick<MicroCourseRecord, "difficulty" | "evidence" | "hypotheses" | "mode">, labels: ExportLabels, level: string): string[] {
  const parts: string[] = [];
  if (record.difficulty.trim()) parts.push(`${level} ${labels.difficulty}`, body(record.difficulty));
  if (record.evidence.trim()) parts.push(`${level} ${labels.evidence}`, body(record.evidence));
  for (const item of record.hypotheses) {
    const note = item.edited ? labels.hypothesisNote.edited : record.mode && labels.hypothesisNote[record.mode];
    parts.push(
      `${level} ${labels.hypothesis}`,
      body(item.text) + (note ? `  \n${note}` : ""),
      ...[
        [labels.support, item.support],
        [labels.counter, item.counter_evidence],
        [labels.missing, item.missing],
      ].flatMap(([label, text]) => (text.trim() ? [`- ${label}${labels.colon}${oneLine(text)}`] : [])),
    );
  }
  return parts;
}

const join = (parts: string[]) => parts.join("\n\n") + "\n";

/** One lesson plan, as shown in the worksheet right now. */
export function planMarkdown(
  plan: PlanText & { status: string },
  record: MicroCourseRecord | undefined,
  block: WorksheetBlock<string>,
  labels: ExportLabels,
): string {
  const title = oneLine(plan.fields.topic) || labels.planTitle;
  return join([
    `# ${title}`,
    plan.status,
    ...(record ? background(record, labels, "##") : []),
    ...planSections(plan, block, labels, "##"),
  ]);
}

/** Everything this browser remembers, readable without this site. */
export function portfolioMarkdown(
  portfolio: Portfolio,
  progress: ProgressLine[],
  block: WorksheetBlock<string>,
  labels: ExportLabels,
  draftOf: (record: MicroCourseRecord) => PlanText,
  formatDate: (iso: string) => string,
  experiments?: { records: ExperimentRecord[]; names: ReportNames; messages: Messages["experiment"] },
  afterPlan?: (record: MicroCourseRecord) => { title: string; at: string; facts: ReportFact[] }[],
  now = new Date(),
): string {
  return join([
    `# ${labels.portfolioTitle}`,
    `${labels.exportedAt} ${formatDate(now.toISOString())}`,
    ...(progress.length > 0 ? [`## ${labels.progress}`] : []),
    ...progress.flatMap(({ title, status, notes }) => [
      `- ${title}${labels.colon}${status}`,
      ...notes.flatMap(({ prompt, text }) => [`**${oneLine(prompt)}**`, body(text)]),
    ]),
    ...[...portfolio.records].reverse().flatMap((record) => {
      const plan = record.plan ?? draftOf(record);
      return [
        `## ${oneLine(plan.fields.topic) || labels.planTitle}`,
        [
          `${labels.started} ${formatDate(record.created_at)}`,
          record.plan ? `${labels.saved} ${formatDate(record.plan.saved_at)}` : labels.draft,
        ].join("  \n"),
        ...background(record, labels, "###"),
        ...planSections(plan, block, labels, "###"),
        ...(afterPlan?.(record) ?? []).flatMap(({ title, at, facts }) => [
          `### ${title}`,
          formatDate(at),
          ...facts.map(({ name, text }) => `**${name}**  \n${body(text)}`),
        ]),
      ];
    }),
    ...(experiments
      ? [...experiments.records].reverse().flatMap((record) => {
          const { names, messages: m } = experiments;
          const { level } = shownReport(record);
          const state = record.report
            ? `${labels.saved} ${formatDate(record.report.saved_at)}`
            : level === "observe" ? m.record.observing : m.record.draft;
          return [
            `## ${names.topic}`,
            [
              m.record.kind.replace("{level}", m.ways[level].name),
              `${labels.started} ${formatDate(record.created_at)}`,
              state,
              m.record.private,
            ].join("  \n"),
            ...reportFacts(record, names, m).flatMap(({ name, text }) => [`### ${name}`, body(text)]),
          ];
        })
      : []),
  ]);
}

/** The full records, for another program or a later import. */
export function portfolioJson(
  portfolio: Portfolio,
  progress: Record<string, unknown>,
  draftOf: (record: MicroCourseRecord) => PlanText,
  now = new Date(),
): string {
  // The stored sheet names its example only; spell the fields out so the file stands on its own.
  const records = portfolio.records.map((record) => ({ ...record, current_fields: draftOf(record).fields }));
  return (
    JSON.stringify(
      { exported_at: now.toISOString(), portfolio: { ...portfolio, records }, course_progress: progress },
      null,
      2,
    ) + "\n"
  );
}
