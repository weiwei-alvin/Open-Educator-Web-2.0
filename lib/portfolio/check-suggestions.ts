import type { Check } from "./checks.ts";
import type { SheetField } from "./record.ts";

/**
 * OPT-03: a concrete next draft for an alignment reminder, so the teacher
 * is not left with only a warning. Fixed templates, not AI: the topic the
 * teacher already wrote is dropped in, nothing else is invented about
 * their class. Nothing is applied until the teacher presses the apply
 * button in the worksheet; applying writes the text into that field as
 * the teacher's own answer, ready to edit. `append` keeps what is there
 * (activities) instead of replacing it.
 */
export type CheckSuggestion = { field: SheetField; text: string; append?: boolean };

const zh = (topic: string): Partial<Record<Check["id"], CheckSuggestion>> => ({
  "vague-outcome": {
    field: "outcome",
    text: `學生能自己寫出或說出${topic}，並用在一個新的情境裡。`,
  },
  "evidence-recognition": {
    field: "evidence_task",
    text: `換一個新的情境，學生自己寫出三句用到${topic}的話，不看範例。`,
  },
  "evidence-prompted": {
    field: "evidence_task",
    text: `換一個新的情境，學生自己寫出三句用到${topic}的話，不看範例。`,
  },
  "measure-incomplete": { field: "attempt", text: "至少一半的學生願意嘗試自己寫或說。" },
  "measure-no-number": { field: "accuracy", text: "嘗試的學生裡，至少一半用對。" },
  "activities-recognition": {
    field: "activities",
    text: `最後加一個：學生自己寫出或說出三句用到${topic}的話，換一個情境再做一次。`,
    append: true,
  },
  "scaffold-missing": {
    field: "scaffold",
    text: "先給範例一起做，再拿掉範例，最後換一個情境讓學生自己做。",
  },
  "parallel-missing": {
    field: "parallel_task",
    text: `隔一週換一個題目：學生自己寫出三句用到${topic}的話，不看範例。`,
  },
  "parallel-same": {
    field: "parallel_task",
    text: `換一個題目和情境：學生自己寫出三句用到${topic}的話，不看範例。`,
  },
});

const en = (topic: string): Partial<Record<Check["id"], CheckSuggestion>> => ({
  "vague-outcome": {
    field: "outcome",
    text: `Students write or say ${topic} on their own and use it in a new situation.`,
  },
  "evidence-recognition": {
    field: "evidence_task",
    text: `In a new situation, students write three sentences using ${topic} on their own, without looking at an example.`,
  },
  "evidence-prompted": {
    field: "evidence_task",
    text: `In a new situation, students write three sentences using ${topic} on their own, without looking at an example.`,
  },
  "measure-incomplete": { field: "attempt", text: "At least half of the students try to write or say it on their own." },
  "measure-no-number": { field: "accuracy", text: "Of the students who try, at least half use it correctly." },
  "activities-recognition": {
    field: "activities",
    text: `Finally: students write or say three sentences using ${topic} on their own, then do it again in a different situation.`,
    append: true,
  },
  "scaffold-missing": {
    field: "scaffold",
    text: "Start with an example together, then remove the example, and finally change the situation so students do it on their own.",
  },
  "parallel-missing": {
    field: "parallel_task",
    text: `A week later, with a different prompt: students write three sentences using ${topic} on their own, without looking at an example.`,
  },
  "parallel-same": {
    field: "parallel_task",
    text: `A different prompt and situation: students write three sentences using ${topic} on their own, without looking at an example.`,
  },
});

/**
 * The suggestion for one reminder, or null when there is nothing honest
 * to draft (topic-changed: only the teacher knows their topic).
 * Measure reminders suggest the standard for the field that triggered.
 */
export function suggestionFor(
  check: Check,
  fields: Partial<Record<SheetField, string>>,
  locale: "zh" | "en",
): CheckSuggestion | null {
  const topic = fields.topic?.trim() || (locale === "zh" ? "這一課的內容" : "this lesson's content");
  const table = locale === "zh" ? zh(topic) : en(topic);
  const suggestion = table[check.id];
  if (!suggestion) return null;
  if (check.id === "measure-incomplete" || check.id === "measure-no-number") {
    // Suggest the attempt/accuracy standard for whichever field triggered.
    const standards =
      locale === "zh"
        ? { attempt: "至少一半的學生願意嘗試自己寫或說。", accuracy: "嘗試的學生裡，至少一半用對。" }
        : {
            attempt: "At least half of the students try to write or say it on their own.",
            accuracy: "Of the students who try, at least half use it correctly.",
          };
    const field = check.field === "accuracy" ? "accuracy" : "attempt";
    return { field, text: standards[field] };
  }
  return suggestion;
}

/** The answers after applying a suggestion: append keeps the teacher's text. */
export function applySuggestion(
  answers: Partial<Record<SheetField, string>>,
  current: Partial<Record<SheetField, string>>,
  suggestion: CheckSuggestion,
): Partial<Record<SheetField, string>> {
  const existing = (current[suggestion.field] ?? "").trim();
  const text = suggestion.append && existing ? `${existing}\n${suggestion.text}` : suggestion.text;
  return { ...answers, [suggestion.field]: text };
}
