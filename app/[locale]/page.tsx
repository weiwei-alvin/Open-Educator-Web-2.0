import type { Metadata } from "next";
import Link from "next/link";
import { BottleneckForm } from "@/components/BottleneckForm";
import { MarkedTopic } from "@/components/MarkedTopic";
import { StatusTag } from "@/components/StatusTag";
import { getMessages } from "@/lib/i18n";
import styles from "./home.module.css";

const levels = ["observe", "try", "full"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { common, home } = getMessages((await params).locale);
  return { title: { absolute: `${common.siteName} | ${home.title}` } };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const { common, home } = getMessages(locale);
  const { experiment, bottleneck } = home;
  return (
    <>
      <h1 className={styles.title}>{home.title}</h1>
      <div className={styles.doors}>
        <section className={styles.experiment} aria-labelledby="experiment-heading">
          <div className={styles.heading}>
            <h2 id="experiment-heading">{experiment.heading}</h2>
            <StatusTag>{common.status.comingSoon}</StatusTag>
          </div>
          <MarkedTopic
            text={experiment.topic}
            mark={experiment.topicMark}
            grid={locale === "zh"}
          />
          <p>{experiment.body}</p>
          <ul className={styles.levels} aria-label={experiment.levelsLabel}>
            {levels.map((level) => (
              <li key={level}>
                <Link href={`/${locale}/studio#${level}`}>
                  <strong>{experiment.levels[level].name}</strong>
                  <span>{experiment.levels[level].action}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="muted small">{experiment.notOpen}</p>
        </section>
        <section className={styles.bottleneck} aria-labelledby="bottleneck-heading">
          <div className={styles.heading}>
            <h2 id="bottleneck-heading">{bottleneck.heading}</h2>
            <StatusTag>{common.status.comingSoon}</StatusTag>
          </div>
          <p>{bottleneck.body}</p>
          <BottleneckForm messages={bottleneck} />
        </section>
      </div>
    </>
  );
}
