import type { Messages } from "@/lib/i18n";
import { courseStates, type CourseState } from "@/lib/portfolio/practice";
import { StatusTag } from "../StatusTag";
import styles from "./StateSteps.module.css";

type Props = { state: CourseState; messages: Messages["practice"]["states"]; planned: string };

/** The course states in order (SPEC §5.2). Shows progress only; nothing here can be ticked. */
export function StateSteps({ state, messages: m, planned }: Props) {
  const now = courseStates.indexOf(state);
  return (
    <ol className={styles.steps} aria-label={m.label}>
      {courseStates.map((id, i) => (
        <li key={id} data-done={i < now || undefined} aria-current={i === now ? "step" : undefined}>
          <span>{m.names[id]}</span>
          {i === now && <span className={styles.now}>{m.now}</span>}
        </li>
      ))}
      <li>
        <span className="muted">{m.later}</span> <StatusTag>{planned}</StatusTag>
      </li>
    </ol>
  );
}
