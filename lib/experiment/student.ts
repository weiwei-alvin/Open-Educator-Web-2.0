import type { Sample } from "../../content/experiments/round-1.ts";
import type { Messages } from "../i18n.ts";

/** What students get: nothing here may hint at where the error is. */
export function studentText(sample: Sample<string>, m: Messages["experiment"]["samples"]): string {
  const { title, lead, tasks, items } = m.student;
  return (
    [
      title,
      lead,
      `${m.question}\n${sample.question}`,
      `${m.answer}\n${sample.answer.map((line, i) => `${i + 1}. ${line}`).join("\n")}`,
      `${tasks}\n${items.map((line, i) => `(${i + 1}) ${line}`).join("\n")}`,
    ].join("\n\n") + "\n"
  );
}
