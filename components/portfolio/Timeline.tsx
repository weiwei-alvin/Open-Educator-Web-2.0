import { formatDate } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import type { TimelineItem } from "@/lib/portfolio/timeline";
import { StatusTag } from "../StatusTag";
import styles from "./Portfolio.module.css";
import { Fact } from "./ResumeCard";

type Props = { locale: Locale; items: TimelineItem[]; messages: Messages["practice"]["timeline"] };

export function Timeline({ locale, items, messages: m }: Props) {
  if (items.length === 0) return null;
  return (
    <section className={styles.records} aria-labelledby="timeline-title">
      <div className="stack prose">
        <h2 id="timeline-title">{m.title}</h2>
        <p>{m.intro}</p>
      </div>
      <ol className={styles.timeline}>
        {items.map(({ key, at, layer, title, about, facts }) => (
          <li key={key} data-layer={layer}>
            <p className="muted small">
              <time dateTime={at}>{formatDate(at, locale)}</time>
            </p>
            <h3>{title}</h3>
            <p>
              <StatusTag>{m.layers[layer]}</StatusTag> <span className="small">{about}</span>
            </p>
            {facts.length > 0 && (
              <dl className={styles.facts}>
                {facts.map(({ name, text }) => (
                  <Fact key={name} name={name} text={text} />
                ))}
              </dl>
            )}
          </li>
        ))}
      </ol>
      <p className="muted small">{m.gave}</p>
    </section>
  );
}
