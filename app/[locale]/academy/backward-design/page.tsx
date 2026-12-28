import type { Metadata } from "next";
import Link from "next/link";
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
        <StatusTag>{m.status}</StatusTag>
        <dl className={styles.facts}>
          {m.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className={styles.section} aria-labelledby="transfer-heading">
        <h2 id="transfer-heading">{m.transferHeading}</h2>
        <ul className={styles.list}>
          {m.transfer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="clo-heading">
        <h2 id="clo-heading">{m.cloHeading}</h2>
        <p>{m.cloIntro}</p>
        <ol className={styles.list}>
          {m.clo.map((item, index) => (
            <li key={item}>
              <span className={styles.code}>CLO-{String(index + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="modules-heading">
        <h2 id="modules-heading">{m.modulesHeading}</h2>
        <p>{m.modulesIntro}</p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">{m.moduleColumns.module}</th>
                <th scope="col">{m.moduleColumns.hours}</th>
                <th scope="col">{m.moduleColumns.question}</th>
                <th scope="col">{m.moduleColumns.output}</th>
                <th scope="col">{m.moduleColumns.status}</th>
              </tr>
            </thead>
            <tbody>
              {m.modules.map((mod) => (
                <tr key={mod.id}>
                  <th scope="row">
                    <span className={styles.code}>{mod.id}</span>
                    {mod.name}
                  </th>
                  <td className={styles.hours}>
                    {mod.hours} {m.hoursUnit}
                  </td>
                  <td>{mod.question}</td>
                  <td>{mod.output}</td>
                  <td>{m.opening}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="capstone-heading">
        <h2 id="capstone-heading">{m.capstoneHeading}</h2>
        <p>{m.capstoneIntro}</p>
        <ol className={styles.list}>
          {m.capstone.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="entries-heading">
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
        <p>
          <Link href={`/${locale}/courses/teaching-present-perfect`}>{m.startLink}</Link>
        </p>
        <p className={styles.note}>{m.note}</p>
      </section>
    </div>
  );
}
