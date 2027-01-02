import type { Metadata } from "next";
import Link from "next/link";
import { BottleneckForm } from "@/components/BottleneckForm";
import { Icon } from "@/components/Icon";
import { RoundStatus } from "@/components/experiment/RoundStatus";
import { MarkedTopic } from "@/components/MarkedTopic";
import { WelcomeGuide } from "@/components/navigation/WelcomeGuide";
import { ResumeCard } from "@/components/portfolio/ResumeCard";
import { courses, firstCoursePart, FLAGSHIP_COURSE_ID } from "@/lib/course/catalog";
import { courseHref, syllabusHref } from "@/lib/course/routes";
import { currentRound } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import styles from "./home.module.css";
import { pageMetadata } from "@/lib/seo";

const levels = ["observe", "try", "full"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const { common, home } = getMessages(locale);
  return pageMetadata({
    locale,
    path: "",
    siteName: common.siteName,
    title: `${common.siteName} | ${home.title}`,
    description: home.intro,
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const part = firstCoursePart(locale);
  const { home, experiment: round, worksheet, navigation, microCourse } = getMessages(locale);
  const { experiment, bottleneck } = home;
  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <h1 className={styles.title}>{home.title}</h1>
        <p className={styles.intro}>{home.intro}</p>
        <h2 className={styles.todayOne}>{home.todayOne}</h2>
        <p className={styles.todayNote}>{home.todayNote}</p>
        <p className="action-row">
          <Link className="btn-primary" href={`/${locale}/micro-course`}>
            {home.directEntry}
            <Icon name="arrow" size={18} />
          </Link>
        </p>
      </div>
      <div className={styles.welcomeSlot}>
        <WelcomeGuide locale={toLocale(locale)} messages={navigation} />
      </div>
      {part && (
        <div className={styles.reminder}>
          <ResumeCard part={part} messages={worksheet.resume} />
        </div>
      )}
      <div className={styles.doors} data-tour="doors">
        <section className={`${styles.experiment} reveal`} aria-labelledby="experiment-heading">
          <div className={styles.heading}>
            <h2 id="experiment-heading">{experiment.heading}</h2>
          </div>
          <div className={styles.topicWrap}>
            <MarkedTopic
              text={experiment.topic}
              mark={experiment.topicMark}
              grid={locale === "zh"}
            />
          </div>
          <p>{experiment.body}</p>
          <div className={styles.statusWrap}>
            <RoundStatus
              locale={toLocale(locale)}
              round={{ id: currentRound.id, startsOn: currentRound.startsOn }}
              messages={round.status}
            />
          </div>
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
          <p className="action-row">
            <Link className="btn-secondary" href={`/${locale}/studio/${currentRound.id}`}>
              {experiment.more}
              <Icon name="arrow" size={18} />
            </Link>
          </p>
        </section>
        <section className={`${styles.bottleneck} reveal`} aria-labelledby="bottleneck-heading">
          <div className={styles.heading}>
            <h2 id="bottleneck-heading">{bottleneck.heading}</h2>
          </div>
          <p>{bottleneck.body}</p>
          <link rel="agent-manifest" href="/agent-manifest.json" />
          <link rel="stylesheet" href="/agent/chat.css" precedence="default" />
          <BottleneckForm messages={bottleneck} chatMessages={microCourse} language={locale === "en" ? "en" : "zh"} href={`/${locale}/micro-course`} />
        </section>
      </div>
      <div className={styles.cards}>
        <section className={`${styles.card} reveal`} aria-labelledby="first-course-heading" data-tour="first-course">
          <p className={styles.cardHeading} id="first-course-heading">{home.firstCourse.heading}</p>
          <h2>{home.firstCourse.title}</h2>
          <p>{home.firstCourse.body}</p>
          <p className="action-row">
            <Link className="btn-primary" href={courseHref(locale, courses[0].id)}>
              {home.firstCourse.link}
              <Icon name="arrow" size={18} />
            </Link>
            <Link className="btn-secondary" href={syllabusHref(locale, FLAGSHIP_COURSE_ID)}>
              {home.firstCourse.syllabusLink}
            </Link>
          </p>
        </section>
        <section className={`${styles.card} reveal`} aria-labelledby="academy-heading" data-tour="academy">
          <p className={styles.cardHeading} id="academy-heading">{home.academy.heading}</p>
          <h2>{home.academy.title}</h2>
          <p>{home.academy.body}</p>
          <p className="action-row">
            <Link className="btn-secondary" href={`/${locale}/academy`}>
              <Icon name="map" size={18} />
              {home.academy.link}
            </Link>
          </p>
        </section>
      </div>
      <section className={styles.agentic} aria-labelledby="agentic-heading">
        <h2 id="agentic-heading">{home.agentic.heading}</h2>
        <p className={styles.agenticBody}>{home.agentic.body}</p>
        <ol className={styles.agenticSteps}>
          {home.agentic.steps.map((step) => (
            <li key={step.name}>
              <strong>{step.name}</strong>
              <span>{step.detail}</span>
            </li>
          ))}
        </ol>
        <h3>{home.agentic.agentsLabel}</h3>
        <ul className={styles.agenticAgents}>
          {home.agentic.agents.map((agent) => (
            <li key={agent.name}>
              <strong>{agent.name}</strong>
              <span>{agent.detail}</span>
            </li>
          ))}
        </ul>
        <p>{home.agentic.control}</p>
        <p className={styles.agenticStatus}>{home.agentic.status}</p>
        <p className="action-row">
          <Link className="btn-secondary" href={`/${locale}/micro-course`}>
            {home.agentic.link}
            <Icon name="arrow" size={18} />
          </Link>
        </p>
      </section>
    </div>
  );
}
