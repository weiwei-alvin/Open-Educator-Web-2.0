import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { firstCoursePart } from "@/lib/course/catalog";
import { currentRound, getRound } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import styles from "./portfolio.module.css";

export async function generateMetadata({ params }: PageProps<"/[locale]/portfolio">): Promise<Metadata> {
  return { title: getMessages((await params).locale).portfolio.title };
}

export default async function PortfolioPage({ params }: PageProps<"/[locale]/portfolio">) {
  const { locale } = await params;
  const { portfolio: m, worksheet, experiment, home } = getMessages(locale);
  const part = firstCoursePart(locale);
  const names = {
    topic: home.experiment.topic,
    samples: Object.fromEntries((getRound(currentRound.id, toLocale(locale))?.samples ?? []).map(({ id, subject }) => [id, subject])),
  };
  return (
    <div className="page">
      <div className="stack">
        <PageIntro title={m.title} intro={m.intro} />
        <p className={styles.status}>
          {m.statusNote}
        </p>
      </div>

      {part && <Portfolio part={part} messages={m.records} worksheet={worksheet} experiment={{ messages: experiment, names }} />}

      <section className={styles.privacy} aria-labelledby="privacy-title">
        <h2 id="privacy-title">{m.privacy.title}</h2>
        <div className="stack prose">
          <p>{m.privacy.body}</p>
          <p>{m.privacy.noScores}</p>
        </div>
      </section>

      <section className={styles.split} aria-labelledby="layers-title">
        <div className="stack">
          <h2 id="layers-title">{m.layers.title}</h2>
          <p>{m.layers.intro}</p>
        </div>
        <ul className={styles.timeline}>
          {m.layers.items.map((layer) => (
            <li key={layer.name}>
              <h3>{layer.name}</h3>
              <p>{layer.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="prompts-title">
        <div className="stack prose">
          <h2 id="prompts-title">{m.prompts.title}</h2>
          <p>{m.prompts.intro}</p>
        </div>
        <ul className={styles.prompts}>
          {m.prompts.questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
      </section>

    </div>
  );
}
