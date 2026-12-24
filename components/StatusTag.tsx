import styles from "./StatusTag.module.css";

/** Marks anything that is visible but not usable yet. */
export function StatusTag({ children }: { children: string }) {
  return <span className={styles.tag}>{children}</span>;
}
