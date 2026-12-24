import styles from "./MarkedTopic.module.css";

type Props = { text: string; mark: string; grid: boolean };

/** The round's topic on manuscript paper (Chinese) or ruled paper (English), circled in red pen. */
export function MarkedTopic({ text, mark, grid }: Props) {
  const [before, after = ""] = text.split(mark, 2);
  const circled = text.includes(mark) && (
    <span className={styles.marked}>
      {mark}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          d="M78 14C52 -2 12 10 6 46c-5 34 26 52 54 48 30-4 42-36 32-60C84 14 58 4 34 10"
        />
      </svg>
    </span>
  );
  if (!grid) {
    return (
      <p className={styles.ruled}>
        {before}
        {circled}
        {after}
      </p>
    );
  }
  // One character per square; a Latin word such as "AI" shares one, as on real manuscript paper.
  const cells = (part: string) => part.match(/[A-Za-z]+|\S/gu) ?? [];
  return (
    <p className={styles.grid}>
      {cells(before).map((cell, i) => (
        <span key={`before-${i}`}>{cell}</span>
      ))}
      {circled}
      {cells(after).map((cell, i) => (
        <span key={`after-${i}`}>{cell}</span>
      ))}
    </p>
  );
}
