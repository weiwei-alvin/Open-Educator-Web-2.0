import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { getMessages } from "@/lib/i18n";
import styles from "./academy.module.css";
import { domains, firstCourseDiscipline } from "./structure";

export async function generateMetadata({ params }: PageProps<"/[locale]/academy">): Promise<Metadata> {
  return { title: getMessages((await params).locale).academy.title };
}

export default async function AcademyPage({ params }: PageProps<"/[locale]/academy">) {
  const { locale } = await params;
  const { academy: m, common } = getMessages(locale);
  // Chinese pages pair each term with its English name; English pages stand alone.
  const paired = locale === "en" ? null : getMessages("en").academy;

  return (
    <div className="page">
      <div className={styles.opening}>
        <PageIntro title={m.title} intro={m.intro} />
        <p className={styles.status}>
          <StatusTag>{common.status.comingSoon}</StatusTag>
          <span>{m.courseStatus}</span>
        </p>
      </div>

      <div className={styles.contents}>
        {domains.map(({ key, numeral, disciplines }) => (
          <section key={key} className={styles.domain} aria-labelledby={`domain-${key}`}>
            <div className={styles.heading}>
              <span className={styles.numeral} aria-hidden="true">
                {numeral}
              </span>
              <div>
                <h2 id={`domain-${key}`}>{m.domains[key]}</h2>
                {paired && (
                  <p className={styles.paired} lang="en">
                    {paired.domains[key]}
                  </p>
                )}
              </div>
            </div>
            <ol className={styles.list}>
              {disciplines.map((number) => (
                <li key={number} className={styles.row}>
                  <span className={styles.number}>{number}</span>
                  <span className={styles.name}>{m.disciplines[number]}</span>
                  {paired && (
                    <span className={styles.paired} lang="en">
                      {paired.disciplines[number]}
                    </span>
                  )}
                  {number === firstCourseDiscipline && (
                    <div className={styles.course}>
                      <p>
                        <span className={styles.courseLabel}>{m.firstCourse.label}</span>
                        <span className={styles.name}>{m.firstCourse.title}</span>
                      </p>
                      {paired && (
                        <p className={styles.paired} lang="en">
                          {paired.firstCourse.title}
                        </p>
                      )}
                      <StatusTag>{common.status.comingSoon}</StatusTag>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
