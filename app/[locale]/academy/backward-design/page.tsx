import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { StatusTag } from "@/components/StatusTag";
import { getMessages } from "@/lib/i18n";
import styles from "./syllabus.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return { title: getMessages((await params).locale).syllabus.title };
}

export default async function SyllabusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const m = getMessages(locale).syllabus;

  return (
    <div className="page">
      <header className={styles.opening}>
        <p className={styles.eyebrow}>{m.eyebrow}</p>
        <h1>{m.title}</h1>
        <p>{m.intro}</p>
        <p className="action-row">
          <Link className="btn-primary" href={`/${locale}/academy/backward-design/m0`}>
            {m.startCourse}
            <Icon name="arrow" size={18} />
          </Link>
          <StatusTag>{m.status}</StatusTag>
        </p>
        <dl className={styles.facts}>
          {m.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className={`${styles.section} reveal`} aria-labelledby="transfer-heading">
        <h2 id="transfer-heading">{m.transferHeading}</h2>
        <ul className={styles.list}>
          {m.transfer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <details className={`${styles.section} ${styles.details}`}>
        <summary id="clo-heading">{m.cloHeading}</summary>
        <p>{m.cloIntro}</p>
        <ol className={styles.list}>
          {m.clo.map((item, index) => (
            <li key={item}>
              <span className={styles.code}>CLO-{String(index + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ol>
      </details>

      <section className={`${styles.section} reveal`} aria-labelledby="modules-heading">
        <h2 id="modules-heading">{m.modulesHeading}</h2>
        <p>{m.modulesIntro}</p>
        <ol className={styles.moduleCards}>
          {m.modules.map((mod, index) => (
            <li key={mod.id} className={`${styles.moduleCard} reveal`} style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}>
              <p className={styles.moduleHead}>
                <span className={styles.code}>{mod.id}</span>
                <span className={styles.hours}>{mod.hours} {m.hoursUnit}</span>
              </p>
              <h3>{mod.name}</h3>
              <p className={styles.moduleQuestion}>{mod.question}</p>
              <p className={styles.moduleOutput}>
                <span>{m.moduleColumns.output}</span>
                {mod.output}
              </p>
              {["M0", "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"].includes(mod.id) ? (
                <p className="action-row">
                  <Link className="btn-secondary" href={`/${locale}/academy/backward-design/${mod.id.toLowerCase()}`}>
                    {m.startModule}
                    <Icon name="arrow" size={18} />
                  </Link>
                  <StatusTag>{m.openNow}</StatusTag>
                </p>
              ) : (
                <StatusTag>{m.opening}</StatusTag>
              )}
            </li>
          ))}
        </ol>
      </section>

      <details className={`${styles.section} ${styles.details}`}>
        <summary id="capstone-heading">{m.capstoneHeading}</summary>
        <p>{m.capstoneIntro}</p>
        <ol className={styles.list}>
          {m.capstone.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>

      <section className={`${styles.section} reveal`} aria-labelledby="entries-heading">
        <h2 id="entries-heading">{m.entriesHeading}</h2>
        <p>{m.entriesIntro}</p>
        <div className={styles.entries}>
          {m.entries.map((entry) => (
            <article key={entry.name} className={styles.entry}>
              <h3>{entry.name}</h3>
              <p className={styles.entryHours}>{entry.hours}</p>
              <p>{entry.detail}</p>
            </article>
          ))}
        </div>
        <p className="action-row">
          <Link className="btn-secondary" href={`/${locale}/courses/teaching-present-perfect`}>
            {m.startLink}
            <Icon name="arrow" size={18} />
          </Link>
        </p>
        <p className={styles.note}>{m.note}</p>
      </section>
    </div>
  );
}
