import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { getMessages } from "@/lib/i18n";
import styles from "./library.module.css";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/library">): Promise<Metadata> {
  const { locale } = await params;
  const { common, library: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/library", siteName: common.siteName, title: m.title, description: m.intro });
}

export default async function LibraryPage({ params }: PageProps<"/[locale]/library">) {
  const { common, library: m } = getMessages((await params).locale);
  return (
    <div className="page">
      <div className="stack">
        <PageIntro title={m.title} intro={m.intro} />
        <p className={styles.status}>
          <StatusTag>{common.status.comingSoon}</StatusTag> {m.statusNote}
        </p>
      </div>

      <section aria-labelledby="consent-title">
        <div className="stack prose">
          <h2 id="consent-title">{m.consent.title}</h2>
          <p>{m.consent.intro}</p>
        </div>
        <div className={styles.card}>
          <div className={styles.column}>
            <h3>{m.consent.sentTitle}</h3>
            <p>{m.consent.sentIntro}</p>
            <ul>
              {m.consent.sent.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.column}>
            <h3>{m.consent.neverTitle}</h3>
            <p>{m.consent.neverIntro}</p>
            <ul>
              {m.consent.never.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className={styles.rule}>{m.consent.rule}</p>
        </div>
      </section>

      <section className={styles.results} aria-labelledby="results-title">
        <h2 id="results-title">{m.results.title}</h2>
        <div>
          <dl>
            {m.results.items.map((item) => (
              <div key={item.name} className={styles.fact}>
                <dt>{item.name}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
          <p className="muted">{m.results.note}</p>
        </div>
      </section>
    </div>
  );
}
