import type { Metadata } from "next";
import Link from "next/link";
import { RoundStatus } from "@/components/experiment/RoundStatus";
import { PageIntro } from "@/components/PageIntro";
import { currentRound } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import styles from "./studio.module.css";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/studio">): Promise<Metadata> {
  const { locale } = await params;
  const { common, studio: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/studio", siteName: common.siteName, title: m.title, description: m.intro });
}

export default async function StudioPage({ params }: PageProps<"/[locale]/studio">) {
  const { locale } = await params;
  const { experiment, studio: m } = getMessages(locale);
  return (
    <div className="page">
      <div className="stack">
        <PageIntro title={m.title} intro={m.intro} />
        <p className={styles.status}>
          {m.statusNote}
        </p>
      </div>

      <section className={styles.round} aria-labelledby="round-title">
        <h2 id="round-title">{m.round.title}</h2>
        <div className="stack">
          <p className={styles.lead}>{m.round.lead}</p>
          <p>{m.round.task}</p>
          <p>{m.round.teacher}</p>
          <p>
            <Link className={styles.panelLink} href={`/${locale}/studio/${currentRound.id}`}>
              {m.round.link}
            </Link>
          </p>
        </div>
      </section>

      <RoundStatus
        locale={toLocale(locale)}
        round={{ id: currentRound.id, startsOn: currentRound.startsOn }}
        messages={experiment.status}
      />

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
