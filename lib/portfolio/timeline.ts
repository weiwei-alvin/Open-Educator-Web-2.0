import { reportFacts, type ReportFact, type ReportNames } from "../experiment/facts.ts";
import type { Messages } from "../i18n.ts";
import { sentenceFields } from "./experiment.ts";
import { countNames, reflectionNames, type PracticeFields } from "./practice.ts";
import type { Portfolio } from "./record.ts";

/** SPEC §7: what I did, what happened, what I thought. The fourth, what I gave, needs sharing. */
export type Layer = "did" | "happened" | "thought";
export type TimelineItem = { key: string; at: string; layer: Layer; title: string; about: string; facts: ReportFact[] };

type Texts = {
  practice: Messages["practice"];
  experiment: { names: ReportNames; messages: Messages["experiment"] };
  /** A plan without a topic. */
  untitled: string;
  /** Shows a YYYY-MM-DD day. */
  day: (value: string) => string;
};

/** A classroom report in reading order. Blank answers are left out. */
export function practiceFacts(fields: PracticeFields, m: Messages["practice"], day: Texts["day"]): ReportFact[] {
  const value = (name: keyof PracticeFields) => fields[name]?.trim() ?? "";
  const [students, attempted, correct] = countNames.map(value);
  return [
    { name: m.fields.taught_on.label, text: value("taught_on") && day(value("taught_on")) },
    { name: m.fields.followed.label, text: m.followed[value("followed") as keyof typeof m.followed] ?? "" },
    {
      name: m.countsLabel,
      text: students && attempted && correct
        ? m.counts.replace("{students}", students).replace("{attempted}", attempted).replace("{correct}", correct)
        : "",
    },
    { name: m.fields.evidence.label, text: value("evidence") },
    { name: m.fields.compared.label, text: m.compared[value("compared") as keyof typeof m.compared] ?? "" },
  ].filter(({ text }) => text);
}

export const reflectionFacts = (fields: PracticeFields, m: Messages["practice"]): ReportFact[] =>
  reflectionNames.map((name) => ({ name: m.fields[name].label, text: fields[name]?.trim() ?? "" })).filter(({ text }) => text);

/** Everything with a date, newest first. Only what was handed in counts as evidence or reflection. */
export function timeline(portfolio: Portfolio, { practice: m, experiment, untitled, day }: Texts): TimelineItem[] {
  const t = m.timeline;
  const courses = portfolio.records.flatMap((record): TimelineItem[] => {
    const about = (record.plan?.fields.topic ?? record.sheet.answers.topic)?.trim() || untitled;
    const item = (key: string, at: string | undefined, layer: Layer, title: string, facts: ReportFact[] = []): TimelineItem[] =>
      at ? [{ key: `${record.id}-${key}`, at, layer, title, about, facts }] : [];
    const { plan, practice, content_done } = record;
    const report = practice?.report.saved;
    const reflection = practice?.reflection.saved;
    return [
      ...item("start", record.created_at, "did", t.started, record.difficulty.trim() ? [{ name: t.difficulty, text: record.difficulty }] : []),
      ...item("content", content_done?.at, "did", t.content),
      ...item("plan", plan?.saved_at, "did", t.plan, plan ? [
        { name: t.step, text: plan.fields.next_step },
        { name: t.prediction, text: plan.fields.prediction },
      ] : []),
      ...item("practice", practice?.started_at, "did", t.practice, practice ? [{ name: m.schedule.day, text: day(practice.lesson_on) }] : []),
      ...item("report", report?.saved_at, "happened", t.report, report ? practiceFacts(report.fields, m, day) : []),
      ...item("reflection", reflection?.saved_at, "thought", t.reflection, reflection ? reflectionFacts(reflection.fields, m) : []),
    ];
  });

  const { names, messages } = experiment;
  const experiments = portfolio.experiments.flatMap((record): TimelineItem[] => {
    const item = (key: string, at: string, layer: Layer, title: string, facts: ReportFact[] = []): TimelineItem =>
      ({ key: `${record.id}-${key}`, at, layer, title, about: names.topic, facts });
    const joined = item("join", record.created_at, "did", t.joined.replace("{level}", messages.ways[record.level].name));
    if (!record.report) return [joined];
    const thoughts = sentenceFields.map((field) => messages.report.fields[field].label);
    const facts = reportFacts(record, names, messages);
    return [
      joined,
      item("report", record.report.saved_at, "happened", t.experimentReport, facts.filter(({ name }) => !thoughts.includes(name))),
      item("reflection", record.report.saved_at, "thought", t.reflection, facts.filter(({ name }) => thoughts.includes(name))),
    ];
  });

  // A whole course's own practice cycle (D-15), named by its course title.
  const coursePractice = Object.entries(portfolio.coursePractice).flatMap(([courseId, practice]): TimelineItem[] => {
    const about = m.course.title;
    const item = (key: string, at: string | undefined, layer: Layer, title: string, facts: ReportFact[] = []): TimelineItem[] =>
      at ? [{ key: `${courseId}-${key}`, at, layer, title, about, facts }] : [];
    const report = practice.report.saved;
    const reflection = practice.reflection.saved;
    return [
      ...item("practice", practice.started_at, "did", t.practice, [{ name: m.schedule.day, text: day(practice.lesson_on) }]),
      ...item("report", report?.saved_at, "happened", t.report, report ? practiceFacts(report.fields, m, day) : []),
      ...item("reflection", reflection?.saved_at, "thought", t.reflection, reflection ? reflectionFacts(reflection.fields, m) : []),
    ];
  });

  // Within one moment, the later step goes first, like the rest of the list.
  return [...courses, ...experiments, ...coursePractice].reverse().sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}
