"use client";

import { TrackLink } from "../navigation/TrackLink";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { blockingBlock, conceptMarks, emptyProgress, revealAnswer, tryAnswer, type Progress } from "@/lib/course/progress";
import { isCheck, type Unit } from "@/lib/course/types";
import type { PlayerMessages } from "@/lib/course/player-messages";
import { noteFinishedPlans } from "@/lib/portfolio/practice";
import { updatePortfolio } from "../portfolio/usePortfolio";
import { FocusToggle } from "../CalmControls";
import { minutesLeft, stepMinutesLeft } from "@/lib/preferences";
import { punct } from "@/lib/punct";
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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const panelId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const step = fullUnit.steps[progress.step];
  const isLast = progress.step === fullUnit.steps.length - 1;
  const stepReady = step.blocks.length > 0 || !loadUnit || loaded !== null;
  const view = progress.finished ? "finished" : progress.step;
  const savedTime = progress.savedAt
    ? new Intl.DateTimeFormat(locale === "en" ? "en" : "zh-TW", { hour: "2-digit", minute: "2-digit" }).format(
        new Date(progress.savedAt),
      )
    : null;
  const stepCount = m.stepCount
    .replace("{n}", String(progress.step + 1))
    .replace("{m}", String(fullUnit.steps.length));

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
    setDrawerOpen(false);
    // Each section has a stable hash (for example #s21) so it can be located and revisited.
    window.history.replaceState(null, "", `#${fullUnit.steps[index].id}`);
    const reached = Math.max(progress.reached, index);
    update({
      step: index,
      reached,
      activityId: fullUnit.steps[index].id,
      reachedActivityId: fullUnit.steps[reached].id,
      finished: false,
    });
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
      <nav
        aria-label={m.stepsLabel}
        className={styles.nav}
        onKeyDown={(event) => {
          // FIX-14: Escape closes the step drawer and returns focus to its toggle.
          if (event.key === "Escape" && drawerOpen) {
            setDrawerOpen(false);
            event.currentTarget.querySelector<HTMLButtonElement>(`.${styles.drawerToggle}`)?.focus();
          }
        }}
      >
        <button
          type="button"
          className={styles.drawerToggle}
          aria-expanded={drawerOpen}
          aria-controls={panelId}
          onClick={() => setDrawerOpen(!drawerOpen)}
        >
          <span>
            {m.stepsLabel} · {stepCount}
          </span>
          <span aria-hidden="true">{drawerOpen ? "▴" : "▾"}</span>
        </button>
        <div className={styles.meta}>
          <div className="progress-track" aria-hidden="true">
            <div
              className="progress-fill"
              style={{ width: `${((progress.finished ? fullUnit.steps.length : progress.step + 1) / fullUnit.steps.length) * 100}%` }}
            />
          </div>
          {!progress.finished && (
            <p className="muted small">
              {stepCount}
              {" · "}
              {m.minutesLeft.replace("{n}", String(stepMinutesLeft(fullUnit.steps.map((item) => item.minutes), progress.step) ?? minutesLeft(fullUnit.steps.length, progress.step, false)))}{step.minutes ? ` · ${m.stepMinutes.replace("{n}", String(step.minutes))}` : ""}
            </p>
          )}
          <p className="muted small" role="status">
            {cannotSave ? m.cannotSave : savedTime ? m.autoSaved.replace("{time}", savedTime) : m.autoSaveNote}
          </p>
          {!progress.finished && progress.step > 0 && (
            <p className="small" role="status">{m.resumeHere.replace("{n}", String(progress.step + 1))}</p>
          )}
        </div>
        <div id={panelId} className={drawerOpen ? `${styles.panel} ${styles.panelOpen}` : styles.panel}>
          <ol className={styles.steps}>
            {fullUnit.steps.map(({ id, title }, index) => (
              <li key={id}>
                <button
                  type="button"
                  aria-label={`${index + 1} ${title}${index < progress.reached || progress.finished ? `${punct(locale).open}${m.doneStep}${punct(locale).close}` : ""}`}
                  aria-current={!progress.finished && index === progress.step ? "step" : undefined}
                  onClick={() => goTo(index)}
                >
                  {index < progress.reached || progress.finished ? "✓ " : ""}{title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <div className={styles.content}>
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
              <TrackLink className="btn-primary" href={next.href}>
                {m.nextUnit.replace("{unit}", next.title)}
              </TrackLink>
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
                  className="btn-secondary"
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
          {step.blocks.map((block, blockIndex) => (
            <BlockView
              key={block.id}
              locale={locale}
              block={block}
              context={blockContext(step.title, step.blocks, blockIndex, locale)}
              progress={progress}
              messages={m}
              onChoose={(key, option) =>
                update({ choices: { ...progress.choices, [key]: option } })
              }
              onWrite={(text) =>
                update({ reflections: { ...progress.reflections, [block.id]: text } })
              }
              onWriteKey={(key, text) =>
                update({ reflections: { ...progress.reflections, [key]: text } })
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
          {/* FIX-15: one "not AI-generated" note per section, even when a
              section has both a plain choice and a check question. */}
          {step.blocks.some(isCheck) ? (
            <p className="muted small">{m.tutor.note}</p>
          ) : step.blocks.some((block) => block.type === "choice") ? (
            <p className="muted small">{m.feedbackNote}</p>
          ) : null}
          <div className={styles.actions}>
            {progress.step > 0 && (
              <button
                type="button"
                className="btn-secondary"
                aria-label={`${m.back}${punct(locale).colon}${fullUnit.steps[progress.step - 1].title}`}
                onClick={() => goTo(progress.step - 1)}
              >
                {m.back}
              </button>
            )}
            <button
              type="button"
              className="btn-primary" onClick={forward}
              aria-label={isLast ? `${m.finish}${punct(locale).colon}${fullUnit.title}` : `${m.next}${punct(locale).colon}${fullUnit.steps[progress.step + 1].title}`}
              disabled={!stepReady}
            >
              {isLast ? m.finish : m.next}
            </button>
            <p role="status">{problem}</p>
          </div>
        </section>
      )}

      <footer className={styles.footer}>
        <p className="action-row">
          <FocusToggle label={m.focusMode} />
          <StepTimer messages={m.timer} />
        </p>
        <p className="muted small">{m.privacy}</p>
        <Restart messages={m} onRestart={restart} />
      </footer>
      </div>
    </div>
  );
}

/**
 * Accessible-name context for one block: the section title, plus an
 * ordinal when sibling blocks share a type and title/prompt (for
 * example the two knowledge cards in 5.1, both titled "5.1 真實評量",
 * or the two "Your work" reflections). BlockView prepends this to
 * region names so a screen-reader region list can tell them apart.
 */
function blockContext(
  stepTitle: string,
  blocks: Unit<string>["steps"][number]["blocks"],
  index: number,
  locale: string,
): string {
  const signature = (block: (typeof blocks)[number]) => {
    const named = block as { title?: string; prompt?: string; name?: string; variant?: string };
    return `${block.type}:${named.title ?? named.prompt ?? named.name ?? named.variant ?? ""}`;
  };
  const mine = signature(blocks[index]);
  const siblings = blocks.filter((block) => signature(block) === mine);
  if (siblings.length < 2) return stepTitle;
  const ordinal = siblings.indexOf(blocks[index]) + 1;
  return locale === "en" ? `${stepTitle} (${ordinal} of ${siblings.length})` : `${stepTitle}（${ordinal}／${siblings.length}）`;
}
