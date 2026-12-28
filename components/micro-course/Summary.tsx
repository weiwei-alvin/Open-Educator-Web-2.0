import Link from "next/link";
import { StatusTag } from "@/components/StatusTag";
import type { Unit } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import type { Hypothesis, SavedPlan } from "@/lib/portfolio/record";
import styles from "./micro-course.module.css";

type Props = {
  language: "zh" | "en";
  messages: Messages["microCourse"];
  comingSoon: string;
  hypothesis: Hypothesis;
  /** As the teacher saved it. */
  plan: SavedPlan["fields"];
  courseUrl: string;
  unit: Unit<string>;
  fit: string | undefined;
};

/** Learn, explore, practise: put together by rules from the saved record. */
export function Summary({ language, messages, comingSoon, hypothesis, plan, courseUrl, unit, fit }: Props) {
  const m = messages.summary;
  return (
    <section className={styles.summary} aria-labelledby="summary-title">
      <h2 id="summary-title">{m.title}</h2>
      <div className={styles.cards}>
        <section className={styles.card} aria-labelledby="card-learn">
          <h3 id="card-learn">{m.learn}</h3>
          <p>
            <strong>{unit.title}</strong>
          </p>
          <p>{fit ?? m.fitAgent}</p>
          <p>
            <Link href={`${courseUrl}/${unit.id}`}>{m.reviewUnit}</Link>
          </p>
        </section>
        <section className={styles.card} aria-labelledby="card-explore">
          <h3 id="card-explore">{m.explore}</h3>
          <p>{m.exploreLead}</p>
          <p className={styles.own}>
            <strong>{hypothesis.text}</strong>
          </p>
          {hypothesis.missing ? (
            <dl>
              <dt>{m.missing}</dt>
              <dd>{hypothesis.missing}</dd>
              <dt>{m.refute}</dt>
              <dd>{hypothesis.counter_evidence}</dd>
            </dl>
          ) : (
            <p>{m.ownHypothesis}</p>
          )}
        </section>
        <section className={styles.card} aria-labelledby="card-practise">
          <h3 id="card-practise">{m.practise}</h3>
          <dl>
            <dt>{m.nextStep}</dt>
            <dd className={styles.own}>{plan.next_step}</dd>
            <dt>{m.prediction}</dt>
            <dd className={styles.own}>{plan.prediction}</dd>
            {plan.compare_later && (
              <>
                <dt>{m.compareLater}</dt>
                <dd className={styles.own}>{plan.compare_later}</dd>
              </>
            )}
          </dl>
        </section>
      </div>
      <div className="stack">
        <h3>{m.next}</h3>
        <ul className="stack">
          <li>
            <Link href={courseUrl}>{m.course}</Link>
          </li>
          <li>
            <Link href={`/${language}/studio`}>{m.experiment}</Link> <StatusTag>{comingSoon}</StatusTag>
          </li>
          <li>
            <Link href={`/${language}/feedback`}>{m.feedback}</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
