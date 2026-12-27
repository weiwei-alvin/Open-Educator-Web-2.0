import { understood, type ConceptMark } from "@/lib/course/progress";
import type { Messages } from "@/lib/i18n";
import styles from "./BlockView.module.css";

/** How many concepts the teacher answered correctly. A place to look back from, not a grade. */
export function Concepts({ marks, messages: m }: { marks: ConceptMark[]; messages: Messages["course"]["concepts"] }) {
  if (marks.length === 0) return null;
  return (
    <div className="stack">
      <p>{m.count.replace("{n}", String(understood(marks))).replace("{m}", String(marks.length))}</p>
      <ul className={styles.list}>
        {marks.map(({ id, concept, result }) => (
          <li key={id}>
            {concept} <span className="muted small">{m.results[result ?? "none"]}</span>
          </li>
        ))}
      </ul>
      <p className="muted small">{m.note}</p>
    </div>
  );
}
