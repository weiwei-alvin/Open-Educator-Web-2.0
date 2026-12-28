import type { Metadata } from "next";
import Link from "next/link";
import { BottleneckForm } from "@/components/BottleneckForm";
import { RoundStatus } from "@/components/experiment/RoundStatus";
import { MarkedTopic } from "@/components/MarkedTopic";
import { WelcomeGuide } from "@/components/navigation/WelcomeGuide";
import { ResumeCard } from "@/components/portfolio/ResumeCard";
import { firstCoursePart } from "@/lib/course/catalog";
import { currentRound } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import styles from "./home.module.css";

const levels = ["observe", "try", "full"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { common, home } = getMessages((await params).locale);
  return { title: { absolute: `${common.siteName} | ${home.title}` } };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const part = firstCoursePart(locale);
  const { home, experiment: round, worksheet, navigation } = getMessages(locale);
  const { experiment, bottleneck } = home;
  return (
    <>
      <h1 className={styles.title}>{home.title}</h1>
      <p className={styles.intro}>{home.intro}</p>
      <WelcomeGuide locale={toLocale(locale)} messages={navigation} />
      {part && (
        <div className={styles.reminder}>
          <ResumeCard part={part} messages={worksheet.resume} only={["compare", "reflect"]} />
        </div>
      )}
      <div className={styles.doors}>
        <section className={styles.experiment} aria-labelledby="experiment-heading">
          <div className={styles.heading}>
            <h2 id="experiment-heading">{experiment.heading}</h2>
          </div>
          <MarkedTopic
            text={experiment.topic}
            mark={experiment.topicMark}
            grid={locale === "zh"}
          />
          <p>{experiment.body}</p>
          <RoundStatus
            locale={toLocale(locale)}
            round={{ id: currentRound.id, startsOn: currentRound.startsOn }}
            messages={round.status}
          />
          <ul className={styles.levels} aria-label={experiment.levelsLabel}>
            {levels.map((level) => (
              <li key={level}>
                <Link href={`/${locale}/studio/${currentRound.id}#${level}`}>
                  <strong>{experiment.levels[level].name}</strong>
                  <span>{experiment.levels[level].action}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p>
            <Link href={`/${locale}/studio/${currentRound.id}`}>{experiment.more}</Link>
          </p>
        </section>
        <section className={styles.bottleneck} aria-labelledby="bottleneck-heading">
          <div className={styles.heading}>
            <h2 id="bottleneck-heading">{bottleneck.heading}</h2>
          </div>
          <p>{bottleneck.body}</p>
          <BottleneckForm messages={bottleneck} href={`/${locale}/micro-course`} />
        </section>
      </div>
      <div className={styles.cards}>
        <section className={styles.card} aria-labelledby="first-course-heading">
          <p className={styles.cardHeading} id="first-course-heading">{home.firstCourse.heading}</p>
          <h2>{home.firstCourse.title}</h2>
          <p>{home.firstCourse.body}</p>
          <p>
            <Link href={`/${locale}/courses/teaching-present-perfect`}>{home.firstCourse.link}</Link>
          </p>
          <p>
            <Link href={`/${locale}/academy/backward-design`}>{home.firstCourse.syllabusLink}</Link>
          </p>
        </section>
        <section className={styles.card} aria-labelledby="academy-heading">
          <p className={styles.cardHeading} id="academy-heading">{home.academy.heading}</p>
          <h2>{home.academy.title}</h2>
          <p>{home.academy.body}</p>
          <p>
            <Link href={`/${locale}/academy`}>{home.academy.link}</Link>
          </p>
        </section>
      </div>
    </>
  );
}
