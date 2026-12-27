import { HANDBACK_SCHEMA_ID } from "../../agent/shared/handoff.js";
import type { Hypothesis, MicroCourseRecord } from "../portfolio/record.ts";

export type Training = { title: string; url: string; status: "open" | "coming-soon" };

/** The summary handed back to the teacher's own AI (SPEC §5.6). Format: agent/shared/handoff.js. */
export type Handback = {
  schema: string;
  status: "completed" | "in_progress";
  mode: "agent" | "scripted";
  language: "zh" | "en";
  difficulty: string;
  hypotheses: Hypothesis[];
  micro_course: { id: string; title: string } | null;
  next_step: string;
  prediction: string;
  compare_later: string;
  return_link: string;
  next_training: Training[];
};

/**
 * Copies named fields only, so the evidence, unit answers, other worksheet fields and other
 * records never leave. Parts the teacher has not finished stay empty.
 */
export function buildHandback({ record, language, unit, finished, returnLink, training }: {
  record: MicroCourseRecord;
  language: "zh" | "en";
  unit: { title: string };
  finished: boolean;
  returnLink: string;
  training: Training[];
}): Handback {
  const plan = record.plan?.fields;
  return {
    schema: HANDBACK_SCHEMA_ID,
    status: finished && plan ? "completed" : "in_progress",
    mode: record.mode ?? "scripted",
    language,
    difficulty: record.difficulty,
    hypotheses: record.hypotheses.map(({ text, support, counter_evidence, missing, edited }) => ({
      text, support, counter_evidence, missing, edited,
    })),
    micro_course: finished ? { id: record.micro_course, title: unit.title } : null,
    next_step: plan?.next_step ?? "",
    prediction: plan?.prediction ?? "",
    compare_later: plan?.compare_later ?? "",
    return_link: returnLink,
    next_training: training,
  };
}

export type HandbackLabels = {
  textTitle: string;
  statuses: Record<Handback["status"], string>;
  difficulty: string;
  hypothesis: string;
  support: string;
  counter: string;
  missing: string;
  source: string;
  modes: Record<Handback["mode"], string>;
  edited: string;
  microCourse: string;
  nextStep: string;
  prediction: string;
  compareLater: string;
  next: string;
  comingSoon: string;
  back: string;
  blank: string;
  colon: string;
};

/** The same summary as plain text, for any AI or notebook the teacher uses. Also what the page shows. */
export function handbackText(h: Handback, t: HandbackLabels): string {
  const line = (label: string, value: string) => `${label}${t.colon}${value.trim() || t.blank}`;
  return [
    t.textTitle,
    t.statuses[h.status],
    "",
    line(t.difficulty, h.difficulty),
    ...h.hypotheses.flatMap((item) => [
      line(t.hypothesis, item.text),
      line(t.support, item.support),
      line(t.counter, item.counter_evidence),
      line(t.missing, item.missing),
      line(t.source, item.edited ? t.edited : t.modes[h.mode]),
    ]),
    line(t.microCourse, h.micro_course?.title ?? ""),
    line(t.nextStep, h.next_step),
    line(t.prediction, h.prediction),
    line(t.compareLater, h.compare_later),
    "",
    t.next,
    ...h.next_training.map(({ title, url, status }) => `- ${title}${status === "open" ? "" : ` ${t.comingSoon}`} ${url}`),
    `${t.back} ${h.return_link}`,
  ].join("\n");
}
