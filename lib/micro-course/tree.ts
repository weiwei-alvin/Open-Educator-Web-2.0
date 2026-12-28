import type { OptionTree } from "../../content/option-tree.ts";
import { fromDifficulty, type Hypothesis, type RecordStart, type Sheet } from "../portfolio/record.ts";

export type Answers = { situation: string; independent: string; practice: string; topic: string };

/** Sentence patterns from the UI dictionary. {options} and {topic} are filled in here. */
export type TreePhrases = {
  /** {option}: around each quoted option. `and` goes between two of them. */
  quote: string;
  and: string;
  support: string;
  noSupport: string;
  against: string;
  topicQuote: string;
  /** {independent} and {practice}: the two answers, saved as the student evidence. */
  evidence: string;
};

export type ScriptedHypothesis = Omit<Hypothesis, "edited"> & { id: string; prefill: Sheet["prefill"] };

/** Fixed rules: the same answers always give the same hypotheses, in the same order. */
export function hypothesesFor(
  tree: OptionTree<string>,
  answers: Answers,
  phrases: TreePhrases,
): ScriptedHypothesis[] {
  const situation = tree.situations.find(({ id }) => id === answers.situation);
  if (!situation) return [];
  const later = [
    tree.independent.find(({ id }) => id === answers.independent),
    tree.practice.find(({ id }) => id === answers.practice),
  ].filter((option) => option !== undefined);
  // Function replacements: a teacher's "$&" must stay as typed.
  const quote = (ids: string[]) =>
    later
      .filter(({ id }) => ids.includes(id))
      .map(({ label }) => phrases.quote.replace("{option}", () => label))
      .join(phrases.and);
  const topic = answers.topic.trim()
    ? phrases.topicQuote.replace("{topic}", () => answers.topic.trim())
    : situation.topicFallback;
  const fill = (text: string) => text.replaceAll("{topic}", () => topic);

  return situation.hypotheses
    .map((item) => {
      const support = quote(item.supports);
      const against = quote(item.against);
      const weight = later.reduce(
        (sum, { id }) => sum + Number(item.supports.includes(id)) - Number(item.against.includes(id)),
        0,
      );
      return {
        weight,
        hypothesis: {
          id: item.id,
          text: item.text,
          support: support ? phrases.support.replace("{options}", () => support) : phrases.noSupport,
          counter_evidence:
            (against ? phrases.against.replace("{options}", () => against) : "") + item.refute,
          missing: item.missing,
          prefill: {
            outcome: fill(item.prefill.outcome),
            evidence_task: fill(item.prefill.evidence),
            activities: fill(item.prefill.activities),
            next_step: fill(item.prefill.nextStep),
          },
        },
      };
    })
    .sort((a, b) => b.weight - a.weight) // stable: ties keep the authored order
    .map(({ hypothesis }) => hypothesis);
}

/** What a confirmed set of options saves. `picked` is undefined when the teacher wrote their own. */
export function scriptedStart(
  tree: OptionTree<string>,
  { answers, difficulty, picked, text, phrases, language }: {
    answers: Answers;
    difficulty: string;
    picked: ScriptedHypothesis | undefined;
    text: string;
    phrases: TreePhrases;
    language: "zh" | "en";
  },
): RecordStart {
  const label = (options: { id: string; label: string }[], id: string) =>
    options.find((option) => option.id === id)?.label ?? "";
  const topic = answers.topic.trim();
  return {
    language,
    mode: "scripted",
    difficulty: difficulty.trim(),
    evidence: phrases.evidence
      .replace("{independent}", () => label(tree.independent, answers.independent))
      .replace("{practice}", () => label(tree.practice, answers.practice)),
    situation: answers.situation,
    hypotheses: [confirmed(picked, text)],
    sheet: {
      example: fromDifficulty,
      prefill: picked?.prefill ?? {},
      answers: topic ? { topic } : {},
    },
  };
}

/** What a hypothesis chosen in the AI conversation saves. Teacher messages are kept word for word. */
export function agentStart(
  messages: string[],
  picked: Omit<Hypothesis, "edited"> | undefined,
  text: string,
  language: "zh" | "en",
  mode: "agent" | "scripted" = "agent",
): RecordStart {
  return {
    language,
    mode,
    difficulty: messages[0] ?? "",
    evidence: messages.slice(1).join("\n"),
    hypotheses: [confirmed(picked, text)],
    // The agents write no worksheet drafts. What they found missing stays on the
    // hypothesis; it is not a task, so it never prefills the evidence-task field.
    sheet: {
      example: fromDifficulty,
      prefill: {},
      answers: {},
    },
  };
}

function confirmed(picked: Omit<Hypothesis, "edited"> | undefined, text: string): Hypothesis {
  return {
    text: text.trim(),
    support: picked?.support ?? "",
    counter_evidence: picked?.counter_evidence ?? "",
    missing: picked?.missing ?? "",
    edited: text.trim() !== picked?.text,
  };
}
