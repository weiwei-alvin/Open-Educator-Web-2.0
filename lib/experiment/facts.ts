import type { Messages } from "../i18n.ts";
import { countFields, sentenceFields, shownReport, type ExperimentRecord } from "../portfolio/experiment.ts";

/** Names for the values a report stores as codes. */
export type ReportNames = { samples: Record<string, string>; topic: string };
export type ReportFact = { name: string; text: string };

/** A report in reading order, for the portfolio page and its text file. Blank answers are left out. */
export function reportFacts(record: ExperimentRecord, names: ReportNames, m: Messages["experiment"]): ReportFact[] {
  const { level, fields } = shownReport(record);
  if (level === "observe") return [];
  const { fields: labels, ages } = m.report;
  const value = (field: keyof typeof labels) => fields[field]?.trim() ?? "";
  const plain = (field: keyof typeof labels) => ({ name: labels[field].label, text: value(field) });
  const attempt = (n: 1 | 2) => {
    const counts = countFields[n].map(value);
    const line = counts.every(Boolean)
      ? m.record.counts.replace("{total}", counts[0]).replace("{found}", counts[1]).replace("{explained}", counts[2])
      : "";
    return [line, value(`evidence_${n}`)].filter(Boolean).join("\n");
  };
  return [
    { name: labels.sample.label, text: names.samples[value("sample")] ?? (value("sample") && m.report.own) },
    { name: labels.age.label, text: ages[value("age") as keyof typeof ages] ?? "" },
    plain("conditions"),
    plain("prediction"),
    { name: m.record.first, text: attempt(1) },
    plain("adjusted"),
    { name: m.record.second, text: attempt(2) },
    ...sentenceFields.map(plain),
  ].filter(({ text }) => text);
}
