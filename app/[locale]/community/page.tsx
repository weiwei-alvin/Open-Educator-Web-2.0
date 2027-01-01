import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { getMessages } from "@/lib/i18n";
import styles from "./community.module.css";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/community">): Promise<Metadata> {
  const { locale } = await params;
  const { common, community: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/community", siteName: common.siteName, title: m.title, description: m.intro });
}

export default async function CommunityPage({ params }: PageProps<"/[locale]/community">) {
  const { common, community: m } = getMessages((await params).locale);
  return (
    <div className="page">
      <div className="stack">
        <PageIntro title={m.title} intro={m.intro} />
        <p className={styles.status}>
          <StatusTag>{common.status.comingSoon}</StatusTag> {m.statusNote}
        </p>
      </div>

      <section aria-labelledby="sharing-title">
        <h2 id="sharing-title">{m.sharing.title}</h2>
        <dl className={styles.answers}>
          {m.sharing.items.map((item) => (
            <div key={item.question}>
              <dt>{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="topics-title">
        <h2 id="topics-title">{m.topics.title}</h2>
        <div className={styles.topics}>
          <div className={styles.first}>
            <h3>{m.topics.first.name}</h3>
            <p>{m.topics.first.body}</p>
          </div>
          <div className={styles.later}>
            <h3>{m.topics.later.name}</h3>
            <p>{m.topics.later.body}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
