import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { getCourse } from "@/lib/course/catalog";
import { getMessages } from "@/lib/i18n";
import styles from "./academy.module.css";
import { domains, firstCourseId } from "./structure";

export async function generateMetadata({ params }: PageProps<"/[locale]/academy">): Promise<Metadata> {
  return { title: getMessages((await params).locale).academy.title };
}

export default async function AcademyPage({ params }: PageProps<"/[locale]/academy">) {
  const { locale } = await params;
  const { academy: m, course: courseMessages } = getMessages(locale);
  const firstCourse = getCourse(firstCourseId, locale);

  return (
    <div className="page">
      <div className={styles.opening}>
        <PageIntro title={m.title} intro={m.intro} />
        <p>{m.courseStatus}</p>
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
              </div>
            </div>
            <ol className={styles.list}>
              {disciplines.map((number) => (
                <li key={number} className={styles.row}>
                  <span className={styles.number}>{number}</span>
                  <span className={styles.name}>{m.disciplines[number]}</span>
                  {firstCourse && number === firstCourse.discipline && (
                    <div className={styles.course}>
                      <p>
                        <span className={styles.courseLabel}>{m.firstCourse.label}</span>
                        <Link className={styles.name} href={`/${locale}/courses/${firstCourse.id}`}>
                          {firstCourse.title}
                        </Link>
                      </p>
                      <StatusTag>{courseMessages.reviewStatus[firstCourse.reviewStatus]}</StatusTag>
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
