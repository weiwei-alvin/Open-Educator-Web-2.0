import Link from "next/link";
import type { Messages } from "@/lib/i18n";
import { MotionToggle } from "./CalmControls";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ messages, locale }: { messages: Messages["common"]; locale: string }) {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <p className={styles.mission}>{messages.footer.mission}</p>
        <p className="muted small">{messages.footer.preview}</p>
        <p>
          <Link href={`/${locale}/feedback`} className={styles.feedbackLink}>{messages.footer.feedback}</Link>
        </p>
        <p>
          <MotionToggle label={messages.footer.motionOff} />
        </p>
      </div>
    </footer>
  );
}
