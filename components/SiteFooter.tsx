import Link from "next/link";
import type { Messages } from "@/lib/i18n";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ messages, locale }: { messages: Messages["common"]; locale: string }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.mission}>{messages.footer.mission}</p>
        <p className="muted small">{messages.footer.preview}</p>
        <p>
          <Link href={`/${locale}/feedback`}>{messages.footer.feedback}</Link>
        </p>
      </div>
    </footer>
  );
}
