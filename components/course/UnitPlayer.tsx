"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { blockingBlock, conceptMarks, emptyProgress, revealAnswer, tryAnswer, type Progress } from "@/lib/course/progress";
import { isCheck, type Unit } from "@/lib/course/types";
import type { PlayerMessages } from "@/lib/course/player-messages";
import { noteFinishedPlans } from "@/lib/portfolio/practice";
import { updatePortfolio } from "../portfolio/usePortfolio";
import { FocusToggle } from "../CalmControls";
import { minutesLeft, stepMinutesLeft } from "@/lib/preferences";
import { BlockView } from "./BlockView";
import { StepTimer } from "./StepTimer";
import { Concepts } from "./Concepts";
import { Restart } from "./Restart";
import styles from "./UnitPlayer.module.css";
import { useProgress } from "./useProgress";
import { readUnitMarks } from "./useUnitMarks";

type Props = {
  locale?: string;
  courseId: string;
  unit: Unit<string>;
  /**
   * Where the full unit JSON lives, when `unit` carries only the first
   * section (module pages, FIX-21). The rest is fetched on mount; until
   * it arrives, later sections show a loading note instead of content.
   */
  loadUnit?: string;
  /** Ids of every open unit except the worksheet, to tell when the content is done. */
  unitIds: readonly string[];
  messages: PlayerMessages;
  /** Offered when the unit is finished. */
  next?: { href: string; title: string };
  afterFinish?: ReactNode;
};

export function UnitPlayer({ locale = "zh", courseId, unit, loadUnit, unitIds, messages: m, next, afterFinish }: Props) {
  const [loaded, setLoaded] = useState<Unit<string> | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!loadUnit || loaded) return;
    let live = true;
    fetch(loadUnit)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<Unit<string>>;
      })
      .then((full) => {
        if (live) {
          setLoaded(full);
          setLoadFailed(false);
        }
      })
      .catch(() => {
        if (live) setLoadFailed(true);
      });
    return () => {
      live = false;
    };
  }, [loadUnit, loaded, attempt]);
  const fullUnit = loaded ?? unit;
  const { progress, save, clear, cannotSave } = useProgress(courseId, fullUnit);
  const [problem, setProblem] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const step = fullUnit.steps[progress.step];
  const isLast = progress.step === fullUnit.steps.length - 1;
  const stepReady = step.blocks.length > 0 || !loadUnit || loaded !== null;
  const view = progress.finished ? "finished" : progress.step;

  // After the teacher moves, start reading at the new heading. Not on first load.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus();
  }, [view]);

  function update(change: Partial<Progress>) {
    setProblem("");
    save({ ...progress, ...change });
  }

  function goTo(index: number) {
    moved.current = true;
    // Each section has a stable hash (for example #s21) so it can be located and revisited.
    window.history.replaceState(null, "", `#${fullUnit.steps[index].id}`);
    update({ step: index, reached: Math.max(progress.reached, index), finished: false });
  }

  // Open the section named in the hash, when it names one of this unit's sections.
  useEffect(() => {
    const index = fullUnit.steps.findIndex((item) => `#${item.id}` === window.location.hash);
    if (index >= 0 && index !== progress.step) {
      const frame = window.requestAnimationFrame(() => goTo(index));
      return () => window.cancelAnimationFrame(frame);
    }
    // Only on first load; later moves go through goTo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function forward() {
    // Open access (development period): unanswered blocks do not hold the
    // teacher back, here or on the last step's finish. Gating returns when
    // the flag is switched off. See blockingBlock in lib/course/progress.ts.
    const pending = blockingBlock(fullUnit, progress.step, progress);
    if (pending) {
      setProblem(isCheck(pending) ? m.needCheck : pending.type === "choice" ? m.needChoice : m.needReflection);
      document.getElementById(`block-${pending.id}`)?.focus();
    } else if (isLast) {
      moved.current = true;
      update({ finished: true, finishedAt: new Date().toISOString() });
      updatePortfolio((stored) => noteFinishedPlans(stored, readUnitMarks(courseId, unitIds)));
    } else {
      goTo(progress.step + 1);
    }
  }

  function restart() {
    moved.current = progress.step !== emptyProgress.step || progress.finished;
    setProblem("");
    clear();
  }

  return (
    <div className={styles.player}>
      <nav aria-label={m.stepsLabel} className={styles.nav}>
        <ol className={styles.steps}>
          {fullUnit.steps.map(({ id, title }, index) => (
            <li key={id}>
              <button
                type="button"
                aria-label={`${index + 1} ${title}${index < progress.reached || progress.finished ? `（${m.doneStep}）` : ""}`}
                aria-current={!progress.finished && index === progress.step ? "step" : undefined}
                onClick={() => goTo(index)}
              >
                {index < progress.reached || progress.finished ? "✓ " : ""}{title}
              </button>
            </li>
          ))}
        </ol>
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((progress.finished ? fullUnit.steps.length : progress.step + 1) / fullUnit.steps.length) * 100}%` }}
          />
        </div>
        {!progress.finished && (
          <p className="muted small">
            {m.stepCount
              .replace("{n}", String(progress.step + 1))
              .replace("{m}", String(fullUnit.steps.length))}
            {" · "}
            {m.minutesLeft.replace("{n}", String(stepMinutesLeft(fullUnit.steps.map((item) => item.minutes), progress.step) ?? minutesLeft(fullUnit.steps.length, progress.step, false)))}{step.minutes ? ` · ${m.stepMinutes.replace("{n}", String(step.minutes))}` : ""}
          </p>
        )}
        <p className="action-row">
          <FocusToggle label={m.focusMode} />
          <StepTimer messages={m.timer} />
        </p>
        {!progress.finished && progress.step > 0 && (
          <p role="status">{m.resumeHere.replace("{n}", String(progress.step + 1))}</p>
        )}
      </nav>

      {progress.finished ? (
        <section className="stack prose">
          <h2 ref={heading} tabIndex={-1}>
            {m.finished}
          </h2>
          <p>{fullUnit.closing}</p>
          <Concepts marks={conceptMarks(fullUnit, progress)} messages={m.concepts} />
          {/* First for teachers in the micro-course: their next step is the worksheet, not the next unit. */}
          {afterFinish}
          {next && (
            <p className="action-row">
              <Link className="btn-primary" href={next.href}>
                {m.nextUnit.replace("{unit}", next.title)}
              </Link>
            </p>
          )}
        </section>
      ) : (
        <section className={styles.step}>
          <h2 ref={heading} tabIndex={-1}>
            {step.title}
          </h2>
          {!stepReady && (
            <p role="status">
              {loadFailed ? m.loadFailed : m.loadingStep}{" "}
              {loadFailed && (
                <button
                  type="button"
                  className={styles.quiet}
                  onClick={() => {
                    setLoadFailed(false);
                    setAttempt((value) => value + 1);
                  }}
                >
                  {m.retryLoad}
                </button>
              )}
            </p>
          )}
          {step.blocks.map((block) => (
            <BlockView
              key={block.id}
              locale={locale}
              block={block}
              progress={progress}
              messages={m}
              onChoose={(key, option) =>
                update({ choices: { ...progress.choices, [key]: option } })
              }
              onWrite={(text) =>
                update({ reflections: { ...progress.reflections, [block.id]: text } })
              }
              onTry={(option) => isCheck(block) && update(tryAnswer(progress, block, option))}
              onReveal={() => {
                if (!isCheck(block)) return;
                update(revealAnswer(progress, block));
                // The button that was pressed goes away.
                document.getElementById(`block-${block.id}`)?.focus();
              }}
            />
          ))}
          {step.blocks.some((block) => block.type === "choice" && !isCheck(block)) && (
            <p className="muted small">{m.feedbackNote}</p>
          )}
          {step.blocks.some(isCheck) && <p className="muted small">{m.tutor.note}</p>}
          <div className={styles.actions}>
            {progress.step > 0 && (
              <button type="button" className={styles.quiet} onClick={() => goTo(progress.step - 1)}>
                {m.back}
              </button>
            )}
            <button type="button" className={styles.main} onClick={forward} disabled={!stepReady}>
              {isLast ? m.finish : m.next}
            </button>
            <p role="status">{problem}</p>
          </div>
        </section>
      )}

      <footer className={styles.footer}>
        <p className="muted small">{cannotSave ? m.cannotSave : m.privacy}</p>
        <Restart messages={m} onRestart={restart} />
      </footer>
    </div>
  );
}
