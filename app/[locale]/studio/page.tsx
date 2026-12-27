import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { getMessages } from "@/lib/i18n";
import styles from "./studio.module.css";

export async function generateMetadata({ params }: PageProps<"/[locale]/studio">): Promise<Metadata> {
  return { title: getMessages((await params).locale).studio.title };
}

/** Day numbers of each phase, in the order of the dictionary phases. */
const phaseDays = [
  [1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14],
];

/** The home page links to these ids. */
const ways = ["observe", "try", "full"] as const;

export default async function StudioPage({ params }: PageProps<"/[locale]/studio">) {
  const { locale } = await params;
  const { common, studio: m } = getMessages(locale);
  return (
    <div className="page">
      <div className="stack">
        <PageIntro title={m.title} intro={m.intro} />
        <p className={styles.status}>
          <StatusTag>{common.status.comingSoon}</StatusTag> {m.statusNote}
        </p>
      </div>

      <section className={styles.round} aria-labelledby="round-title">
        <h2 id="round-title">{m.round.title}</h2>
        <div className="stack">
          <p className={styles.lead}>{m.round.lead}</p>
          <p>{m.round.task}</p>
          <p>{m.round.teacher}</p>
        </div>
      </section>

      <section aria-labelledby="ways-title">
        <div className={`stack prose ${styles.sectionHead}`}>
          <h2 id="ways-title">{m.ways.title}</h2>
          <p>{m.ways.intro}</p>
        </div>
        {ways.map((id) => (
          <section key={id} id={id} className={styles.way} aria-labelledby={`${id}-title`}>
            <h3 id={`${id}-title`}>{m.ways[id].name}</h3>
            <p>{m.ways[id].body}</p>
            <dl className="small">
              <dt className="muted">{m.ways.keepsLabel}</dt>
              <dd>{m.ways[id].keeps}</dd>
            </dl>
          </section>
        ))}
      </section>

      <section aria-labelledby="flow-title">
        <div className={`stack prose ${styles.sectionHead}`}>
          <h2 id="flow-title">{m.flow.title}</h2>
          <p>{m.flow.intro}</p>
        </div>
        <ol className={styles.flow}>
          {m.flow.phases.map((phase, i) => (
            <li key={phase.name}>
              <div className={styles.days} aria-hidden="true">
                {phaseDays[i].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className={styles.phase}>
                <h3>{phase.name}</h3>
                <p className="small muted">{phase.days}</p>
                <p>{phase.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="stack prose" aria-labelledby="later-title">
        <h2 id="later-title">{m.later.title}</h2>
        <p>{m.later.body}</p>
        <p>
          <Link href={`/${locale}/courses/teaching-present-perfect/unit-3`}>{m.later.link}</Link>
        </p>
      </section>
    </div>
  );
}
