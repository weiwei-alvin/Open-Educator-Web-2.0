import type { Messages } from "@/lib/i18n";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ messages }: { messages: Messages["common"] }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.mission}>{messages.footer.mission}</p>
        <p className="muted small">{messages.footer.preview}</p>
      </div>
    </footer>
  );
}
