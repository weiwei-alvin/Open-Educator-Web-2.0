"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import player from "@/components/course/UnitPlayer.module.css";
import { updatePortfolio, usePortfolio } from "@/components/portfolio/usePortfolio";
import type { OptionTree } from "@/content/option-tree";
import type { Unit } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import { readDraft, setDraft } from "@/lib/micro-course/draft";
import { cameFromCaller, rememberReturn, type Start } from "@/lib/micro-course/handoff";
import { agentStart } from "@/lib/micro-course/tree";
import { currentRecord, setCurrent, startRecord, type RecordStart } from "@/lib/portfolio/record";
import { Arrival } from "./Arrival";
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
  /** Only pages from this origin may pass a difficulty in or get the summary back. */
  callerOrigin: string;
  /** False when no story is approved in this language; the flow goes on without one. */
  hasStory: boolean;
};

const never = () => () => {};

/**
 * Door two, the same route an outside invitation leads to: difficulty and evidence, confirmed
 * hypothesis, unit 1, worksheet, small step and prediction, summary.
 * `chat` runs the AI agents; `options` is the no-model version; `fallback` is `options` shown
 * under a conversation that could not go on.
 */
export function MicroCourseFlow({ language, messages: m, comingSoon, tree, courseId, unit, callerOrigin, hasStory }: Props) {
  const { portfolio, ready, cannotSave } = usePortfolio();
  const [mode, setMode] = useState<"chat" | "options" | "fallback">("chat");
  const [text, setText] = useState(readDraft);
  /** Coming from the home page with a new difficulty starts anew, even if an older one is open. */
  const [startingNew, setStartingNew] = useState(() => readDraft() !== "");
  const [confirmedHere, setConfirmedHere] = useState(false);
  /** Each new difficulty gets a conversation of its own. */
  const [round, setRound] = useState(0);
  const fromCaller = useSyncExternalStore(never, cameFromCaller, () => false);
  const [arrival, setArrival] = useState<"open" | "missing" | "declined" | "accepted" | "over">("open");
  const arriving = fromCaller && arrival === "open";
  const chat = useRef<HTMLDivElement>(null);

  const current = currentRecord(portfolio);
  // The worksheet can also start a record of its own, without a hypothesis.
  const saved = current && current.hypotheses.length > 0 ? current : undefined;
  const record = startingNew || arriving ? undefined : saved;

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
    setArrival("over");
  }

  function endArrival(result: "missing" | "declined" | "accepted") {
    setArrival(result);
    // A reload should not ask for the same content again.
    history.replaceState(history.state, "", location.pathname);
  }

  function accept(id: string, start: Start) {
    const [picked] = start.hypotheses;
    const said = [start.difficulty, ...(start.evidence ? [start.evidence] : [])];
    let saved = "";
    updatePortfolio((now) => {
      const next = startRecord(now, {
        ...agentStart(said, picked, picked.text, start.language, start.mode),
        // The caller knows whether the teacher rewrote it; the texts alone do not show it.
        hypotheses: start.hypotheses,
        micro_course: `${courseId}/${start.unit_id}`,
      });
      saved = next.current ?? "";
      return next;
    });
    rememberReturn(id, saved);
    setStartingNew(false);
    setConfirmedHere(true);
    endArrival("accepted");
  }

  function switchToOptions() {
    setText(chat.current?.querySelector("textarea")?.value ?? "");
    setMode("options");
  }

  // The agents still have something to say after the choice, so the conversation stays.
  const talkedHere = confirmedHere && arrival !== "accepted";
  const showChat = ready && !arriving && mode !== "options" && (!record || talkedHere);
  if (arriving) {
    return <Arrival messages={m} callerOrigin={callerOrigin} onAccept={accept} onNone={endArrival} />;
  }
  return (
    <>
      {(arrival === "missing" || arrival === "declined") && <p role="status">{m.arrival[arrival]}</p>}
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
          callerOrigin={callerOrigin}
          hasStory={hasStory}
        />
      )}
    </>
  );
}
