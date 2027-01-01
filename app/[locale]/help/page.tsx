import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageIntro } from "@/components/PageIntro";
import styles from "./help.module.css";
import { ReplayGuide } from "@/components/navigation/WelcomeGuide";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/help">): Promise<Metadata> {
  const { locale } = await params;
  const { common, navigation: { help: m } } = getMessages(locale);
  return pageMetadata({ locale, path: "/help", siteName: common.siteName, title: m.title, description: m.intro });
}

const sectionPaths = ["/about", "/", "/micro-course", "/academy", "/pathway", "/portfolio"];

export default async function HelpPage({ params }: PageProps<"/[locale]/help">) {
  const { locale } = await params;
  const { navigation } = getMessages(locale);
  const help = navigation.help;
  return (
    <div className="page">
      <PageIntro title={help.title} intro={help.intro} />
      <section className="stack" aria-label={help.replay}>
        <p>
          <ReplayGuide locale={toLocale(locale)} label={help.replay} />
        </p>
        <p className="muted small">{help.replayNote}</p>
      </section>
      <div className={styles.grid}>
        {help.sections.map((section, index) => (
          <section
            key={sectionPaths[index]}
            className={`${styles.card} reveal`}
            style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
            aria-labelledby={`help-${index}`}
          >
            <details><summary>{section.title}</summary><p>{section.body}</p></details>
            <p>
              <Link className="btn-secondary" href={`/${locale}${sectionPaths[index] === "/" ? "" : sectionPaths[index]}`}>
                {section.link}
                <Icon name="arrow" size={16} />
              </Link>
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
