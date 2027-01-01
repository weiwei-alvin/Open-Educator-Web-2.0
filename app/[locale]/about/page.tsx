import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { getMessages } from "@/lib/i18n";
import styles from "./about.module.css";
import { available, roster } from "./roster";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const { common, about: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/about", siteName: common.siteName, title: m.title, description: m.intro });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  const { about: m, common } = getMessages(locale);

  return (
    <div className="page">
      <PageIntro title={m.title} intro={m.intro} />

      <div className={styles.vision}>
        <section className={styles.topic}>
          <h2>{m.mission.heading}</h2>
          <div className="stack prose">
            <p>{m.mission.body}</p>
            <p className={styles.belief}>{m.mission.belief}</p>
          </div>
        </section>

        <section className={styles.topic}>
          <h2>{m.method.heading}</h2>
          <dl className={styles.lines}>
            {m.method.items.map(({ term, detail }) => (
              <div key={term} className={styles.method}>
                <dt className={styles.term}>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.topic}>
          <h2>{m.loop.heading}</h2>
          <ol className={`${styles.lines} ${styles.steps}`}>
            {m.loop.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className={styles.topic}>
          <h2>{m.agentic.heading}</h2>
          <div className="stack prose">
            <p>{m.agentic.body}</p>
            <ul className={styles.lines}>
              {m.agentic.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="muted">{m.agentic.status}</p>
          </div>
        </section>

        <section className={styles.topic}>
          <h2>{m.not.heading}</h2>
          <ul className={styles.lines}>
            {m.not.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className={styles.roster}>
        <div className="stack prose">
          <h2>{m.roster.heading}</h2>
          <p>{m.roster.body}</p>
          <p>{m.roster.contact}</p>
          <p>{m.roster.status}</p>
        </div>

        {roster.map(({ key, roles }) => (
          <section key={key} className={styles.group}>
            <div className={`prose ${styles.groupHeading}`}>
              <h3>{m.roster.groups[key].heading}</h3>
              <p className="muted">{m.roster.groups[key].note}</p>
            </div>
            <dl className={styles.roles}>
              {roles.map(({ code, id }) => (
                <div key={code} className={styles.role}>
                  <dt className={styles.identity}>
                    <span className={styles.code}>{code}</span>{" "}
                    <span className={styles.term}>{m.roster.roles[code].name}</span>{" "}
                    {/* The agent identifiers are English, so only the English page shows them. */}
                    {locale === "en" && (
                      <span className={styles.id} translate="no">
                        {id}
                      </span>
                    )}
                  </dt>
                  <dd>{m.roster.roles[code].does}</dd>
                  <dd className={styles.status}>
                    {available.includes(code) ? (
                      <Link href={`/${locale}/micro-course`}>{m.roster.tryIt}</Link>
                    ) : (
                      <StatusTag>{common.status.planned}</StatusTag>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </section>
    </div>
  );
}
