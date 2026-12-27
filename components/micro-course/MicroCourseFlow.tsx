"use client";

import { useRef, useState } from "react";
import player from "@/components/course/UnitPlayer.module.css";
import { updatePortfolio, usePortfolio } from "@/components/portfolio/usePortfolio";
import type { OptionTree } from "@/content/option-tree";
import type { Unit } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import { readDraft, setDraft } from "@/lib/micro-course/draft";
import { agentStart } from "@/lib/micro-course/tree";
import { currentRecord, setCurrent, startRecord, type RecordStart } from "@/lib/portfolio/record";
import styles from "./micro-course.module.css";
import { MicroCourseChat } from "./MicroCourseChat";
import { OptionTreeForm } from "./OptionTreeForm";
import { Route } from "./Route";

type Props = {
  language: "zh" | "en";
  messages: Messages["microCourse"];
  comingSoon: string;
  tree: OptionTree<string>;
  courseId: string;
  unit: Unit<string>;
};

/**
 * Door two, the same route an outside invitation leads to: difficulty and evidence, confirmed
 * hypothesis, unit 1, worksheet, small step and prediction, summary.
 * `chat` runs the AI agents; `options` is the no-model version; `fallback` is `options` shown
 * under a conversation that could not go on.
 */
export function MicroCourseFlow({ language, messages: m, comingSoon, tree, courseId, unit }: Props) {
  const { portfolio, ready, cannotSave } = usePortfolio();
  const [mode, setMode] = useState<"chat" | "options" | "fallback">("chat");
  const [text, setText] = useState(readDraft);
  /** Coming from the home page with a new difficulty starts anew, even if an older one is open. */
  const [startingNew, setStartingNew] = useState(() => readDraft() !== "");
  const [confirmedHere, setConfirmedHere] = useState(false);
  /** Each new difficulty gets a conversation of its own. */
  const [round, setRound] = useState(0);
  const chat = useRef<HTMLDivElement>(null);

  const current = currentRecord(portfolio);
  // The worksheet can also start a record of its own, without a hypothesis.
  const saved = current && current.hypotheses.length > 0 ? current : undefined;
  const record = startingNew ? undefined : saved;

  function confirm(start: RecordStart) {
    updatePortfolio((now) => startRecord(now, { ...start, micro_course: `${courseId}/${unit.id}` }));
    setDraft("");
    setStartingNew(false);
    setConfirmedHere(true);
  }

  function startNew() {
    updatePortfolio((now) => setCurrent(now, null));
    setText("");
    setMode("chat");
    setRound(round + 1);
    setConfirmedHere(false);
  }

  function switchToOptions() {
    setText(chat.current?.querySelector("textarea")?.value ?? "");
    setMode("options");
  }

  // The agents still have something to say after the choice, so the conversation stays.
  const showChat = ready && mode !== "options" && (!record || confirmedHere);
  return (
    <>
      {startingNew && saved && (
        <p>
          {m.resume}{" "}
          <button
            type="button"
            className={styles.link}
            onClick={() => {
              setDraft("");
              setStartingNew(false);
            }}
          >
            {m.resumeLink}
          </button>
        </p>
      )}
      {showChat && (
        <div key={round} ref={chat} className="stack">
          <MicroCourseChat
            language={language}
            messages={m}
            unitUrl={`/${language}/courses/${courseId}/${unit.id}`}
            initialText={text}
            onChosen={({ messages, picked, text: chosen }) =>
              confirm(agentStart(messages, picked, chosen, language))
            }
            onScripted={(difficulty) => {
              setText(difficulty);
              setMode("fallback");
            }}
          />
          {mode === "chat" && !record && (
            <div className={styles.switch}>
              <button type="button" className={player.quiet} aria-describedby="use-options-note" onClick={switchToOptions}>
                {m.useOptions}
              </button>
              <p id="use-options-note" className="muted small">
                {m.useOptionsNote}
              </p>
            </div>
          )}
        </div>
      )}
      {mode !== "chat" && !record && (
        <OptionTreeForm
          language={language}
          messages={m}
          tree={tree}
          initialText={text}
          onConfirm={confirm}
          onUseChat={
            mode === "options"
              ? (difficulty) => {
                  setText(difficulty);
                  setMode("chat");
                }
              : undefined
          }
        />
      )}
      {record && (
        <Route
          language={language}
          messages={m}
          comingSoon={comingSoon}
          record={record}
          courseId={courseId}
          unit={unit}
          fit={tree.situations.find(({ id }) => id === record.situation)?.fit}
          cannotSave={cannotSave}
          focus={confirmedHere}
          onStartNew={startNew}
        />
      )}
    </>
  );
}
