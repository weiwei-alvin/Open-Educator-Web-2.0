"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type SubmitEvent } from "react";
import block from "@/components/course/BlockView.module.css";
import player from "@/components/course/UnitPlayer.module.css";
import type { OptionTree } from "@/content/option-tree";
import type { Messages } from "@/lib/i18n";
import { hypothesesFor, scriptedStart } from "@/lib/micro-course/tree";
import type { RecordStart } from "@/lib/portfolio/record";
import styles from "./micro-course.module.css";

const other = "other";

type Props = {
  language: "zh" | "en";
  messages: Messages["microCourse"];
  tree: OptionTree<string>;
  initialText: string;
  onConfirm(start: RecordStart): void;
  /** Absent when the AI conversation is not available. */
  onUseChat?(difficulty: string): void;
};

/** The no-model path: fixed questions lead to fixed hypotheses. Nothing here is sent anywhere. */
export function OptionTreeForm({ language, messages: m, tree, initialText, onConfirm, onUseChat }: Props) {
  const t = m.tree;
  const [difficulty, setDifficulty] = useState(initialText);
  const [answers, setAnswers] = useState({ situation: "", independent: "", practice: "", topic: "" });
  const [pickedId, setPickedId] = useState("");
  const [text, setText] = useState("");
  const [problem, setProblem] = useState("");
  const difficultyField = useRef<HTMLTextAreaElement>(null);
  const hypothesisField = useRef<HTMLTextAreaElement>(null);

  const answered = answers.situation !== "" && answers.independent !== "" && answers.practice !== "";
  const hypotheses = useMemo(
    () => (answered ? hypothesesFor(tree, answers, t.phrases) : []),
    [answered, tree, answers, t],
  );

  function chooseSituation(situation: string) {
    setAnswers({ ...answers, situation });
    // Another situation has other hypotheses; the old choice no longer fits.
    setPickedId("");
    setText("");
    setProblem("");
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (hypotheses.length === 0) return;
    if (!difficulty.trim()) {
      setProblem(t.needDifficulty);
      difficultyField.current?.focus();
    } else if (!text.trim()) {
      setProblem(m.chat.chooseFirst);
      hypothesisField.current?.focus();
    } else {
      const picked = hypotheses.find(({ id }) => id === pickedId);
      onConfirm(scriptedStart(tree, { answers, difficulty, picked, text, phrases: t.phrases, language }));
    }
  }

  const question = (
    name: "situation" | "independent" | "practice",
    options: { id: string; label: string }[],
    onPick: (id: string) => void,
  ) => (
    <fieldset className={block.choice}>
      <legend>{t[name]}</legend>
      {options.map(({ id, label }) => (
        <label key={id}>
          <input
            type="radio"
            name={`tree-${name}`}
            value={id}
            checked={answers[name] === id}
            onChange={() => onPick(id)}
          />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );

  return (
    <form className={styles.tree} onSubmit={submit} aria-labelledby="tree-title">
      <div className="stack prose">
        <h2 id="tree-title">{t.title}</h2>
        <p className={styles.mode}>{t.mode}</p>
        {onUseChat && (
          <button type="button" className={player.quiet} onClick={() => onUseChat(difficulty)}>
            {m.useChat}
          </button>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="tree-difficulty">{t.difficulty}</label>
        <textarea
          ref={difficultyField}
          id="tree-difficulty"
          rows={3}
          autoComplete="off"
          aria-describedby="tree-difficulty-hint"
          value={difficulty}
          onChange={(event) => {
            setDifficulty(event.target.value);
            setProblem("");
          }}
        />
        <p id="tree-difficulty-hint" className="muted small">{t.difficultyHint}</p>
      </div>

      {question("situation", [...tree.situations, { id: other, label: t.other }], chooseSituation)}

      {answers.situation === other ? (
        <div className="stack prose" role="status">
          <p>{onUseChat ? t.otherNote : t.otherNoteNoChat}</p>
          <p>
            <Link href={`/${language}/academy`}>{t.otherLink}</Link>
          </p>
        </div>
      ) : (
        <>
          {question("independent", tree.independent, (independent) => setAnswers({ ...answers, independent }))}
          {question("practice", tree.practice, (practice) => setAnswers({ ...answers, practice }))}
          <div className={styles.field}>
            <label htmlFor="tree-topic">{t.topic}</label>
            <input
              id="tree-topic"
              type="text"
              autoComplete="off"
              maxLength={80}
              aria-describedby="tree-topic-hint"
              value={answers.topic}
              onChange={(event) => setAnswers({ ...answers, topic: event.target.value })}
              onKeyDown={(event) => {
                // Enter here would confirm a hypothesis further down.
                if (event.key === "Enter") event.preventDefault();
              }}
            />
            <p id="tree-topic-hint" className="muted small">{t.topicHint}</p>
          </div>

          <p role="status" className="prose">
            {answered ? t.ready.replace("{n}", String(hypotheses.length)) : t.waiting}
          </p>
          {answered && (
            <>
              <fieldset className={styles.hypotheses}>
                <legend>{m.chat.hypothesesTitle}</legend>
                {hypotheses.map((item) => (
                  <div key={item.id} className={styles.hypothesis}>
                    <label>
                      <input
                        type="radio"
                        name="tree-hypothesis"
                        value={item.id}
                        checked={pickedId === item.id}
                        onChange={() => {
                          setPickedId(item.id);
                          setText(item.text);
                          setProblem("");
                        }}
                      />
                      <span>{item.text}</span>
                    </label>
                    <dl>
                      <dt>{m.chat.support}</dt>
                      <dd>{item.support}</dd>
                      <dt>{m.chat.counter}</dt>
                      <dd>{item.counter_evidence}</dd>
                      <dt>{m.chat.missing}</dt>
                      <dd>{item.missing}</dd>
                    </dl>
                  </div>
                ))}
              </fieldset>
              <div className={styles.field}>
                <label htmlFor="tree-hypothesis">{m.chat.edit}</label>
                <textarea
                  ref={hypothesisField}
                  id="tree-hypothesis"
                  rows={2}
                  autoComplete="off"
                  value={text}
                  onChange={(event) => {
                    setText(event.target.value);
                    setProblem("");
                  }}
                />
              </div>
              <div className={player.actions}>
                <button type="submit" className={player.main}>
                  {m.chat.choose}
                </button>
                <p role="status">{problem}</p>
              </div>
            </>
          )}
        </>
      )}
    </form>
  );
}
