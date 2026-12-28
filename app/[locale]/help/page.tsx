import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { ReplayGuide } from "@/components/navigation/WelcomeGuide";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";

export async function generateMetadata({ params }: PageProps<"/[locale]/help">): Promise<Metadata> {
  return { title: getMessages((await params).locale).navigation.help.title };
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
      {help.sections.map((section, index) => (
        <section key={sectionPaths[index]} className="stack" aria-labelledby={`help-${index}`}>
          <h2 id={`help-${index}`}>{section.title}</h2>
          <p>{section.body}</p>
          <p>
            <Link href={`/${locale}${sectionPaths[index] === "/" ? "" : sectionPaths[index]}`}>{section.link}</Link>
          </p>
        </section>
      ))}
    </div>
  );
}
