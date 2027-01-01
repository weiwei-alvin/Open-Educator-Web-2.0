import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { firstCoursePart, flagshipCourse } from "@/lib/course/catalog";
import { currentRound, getRound } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import styles from "./portfolio.module.css";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/portfolio">): Promise<Metadata> {
  const { locale } = await params;
  const { common, portfolio: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/portfolio", siteName: common.siteName, title: m.title, description: m.intro, noIndex: true });
}

export default async function PortfolioPage({ params }: PageProps<"/[locale]/portfolio">) {
  const { locale } = await params;
  const { portfolio: m, worksheet, experiment, home, practice, course } = getMessages(locale);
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

      {part && <Portfolio part={part} messages={m.records} worksheet={worksheet} experiment={{ messages: experiment, names }} practice={practice} concepts={course.concepts.count} flagship={flagshipCourse(locale)} pieceTitles={course.capstone.pieces} />}

      <section className={styles.privacy} aria-labelledby="privacy-title">
        <h2 id="privacy-title">{m.privacy.title}</h2>
        <div className="stack prose">
          <p>{m.privacy.body}</p>
          <p>{m.privacy.noScores}</p>
        </div>
      </section>
    </div>
  );
}
