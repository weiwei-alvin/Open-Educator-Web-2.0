import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/components/experiment/Experiment.module.css";
import { RoundFlow } from "@/components/experiment/RoundFlow";
import { RoundStatus } from "@/components/experiment/RoundStatus";
import { Samples } from "@/components/experiment/Samples";
import { Ways } from "@/components/experiment/Ways";
import { PageIntro } from "@/components/PageIntro";
import { getRound, rounds } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return rounds.map(({ id }) => ({ roundId: id }));
}

type Props = PageProps<"/[locale]/studio/[roundId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, roundId } = await params;
  const { common, home } = getMessages(locale);
  return pageMetadata({
    locale,
    path: `/studio/${roundId}`,
    siteName: common.siteName,
    title: home.experiment.topic,
    description: home.experiment.body,
  });
}

export default async function RoundPage({ params }: Props) {
  const { locale: value, roundId } = await params;
  const locale = toLocale(value);
  const round = getRound(roundId, locale);
  if (!round) notFound();
  const { experiment: m, home, studio, worksheet } = getMessages(locale);
  return (
    <div className="page">
      <div className="stack">
        <p>
          <Link href={`/${locale}/studio`}>{studio.title}</Link>
        </p>
        <PageIntro title={home.experiment.topic} intro={home.experiment.body} />
        <RoundStatus locale={locale} round={{ id: round.id, startsOn: round.startsOn }} messages={m.status} />
      </div>

      <section className="stack prose" aria-labelledby="about-title">
        <h2 id="about-title">{m.about.title}</h2>
        {m.about.body.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p className="muted small">{m.about.note}</p>
      </section>

      <section aria-labelledby="ways-title">
        <div className={`stack prose ${styles.sectionHead}`}>
          <h2 id="ways-title">{m.ways.title}</h2>
          <p>{m.ways.intro}</p>
        </div>
        <Ways locale={locale} roundId={round.id} messages={m.ways} cannotSaveText={worksheet.cannotSave} />
      </section>

      <section aria-labelledby="samples-title">
        <div className={`stack prose ${styles.sectionHead}`}>
          <h2 id="samples-title">{m.samples.title}</h2>
          <p>{m.samples.intro}</p>
          <p className="small">{m.samples.draft}</p>
          <p id="download-note" className="muted small">
            {m.samples.downloadNote}
          </p>
        </div>
        <Samples samples={round.samples} messages={m.samples} />
      </section>

      <section aria-labelledby="flow-title">
        <div className={`stack prose ${styles.sectionHead}`}>
          <h2 id="flow-title">{m.flow.title}</h2>
          <p>{m.flow.intro}</p>
          <p className="muted small">{m.flow.note}</p>
        </div>
        <RoundFlow startsOn={round.startsOn} messages={m.flow} />
      </section>
    </div>
  );
}
