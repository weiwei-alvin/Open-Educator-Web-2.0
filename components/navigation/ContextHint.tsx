import styles from "./Navigation.module.css";

/** A short, non-blocking purpose-and-next-step note (NAV-03). */
export function ContextHint({ purpose, next }: { purpose: string; next: string }) {
  return (
    <aside className={styles.hint}>
      <p>{purpose}</p>
      <p className={styles.hintNext}>{next}</p>
    </aside>
  );
}
