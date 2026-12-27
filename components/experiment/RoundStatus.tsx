"use client";

import { roundDates, roundState } from "@/lib/experiment/round";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { findExperiment } from "@/lib/portfolio/experiment";
import { usePortfolio } from "../portfolio/usePortfolio";
import styles from "./Experiment.module.css";
import { useToday } from "./useToday";

type Props = { locale: Locale; round: { id: string; startsOn: string | null }; messages: Messages["experiment"]["status"] };

/** Days left and participants, counted from what this browser knows. */
export function RoundStatus({ locale, round, messages: m }: Props) {
  const today = useToday();
  const { portfolio, ready } = usePortfolio();
  const dates = round.startsOn && roundDates(round.startsOn, locale);
  const joined = findExperiment(portfolio, round.id) ? 1 : 0;
  return (
    <div className={styles.status}>
      <dl aria-label={m.label}>
        <div>
          <dt>{m.dates}</dt>
          <dd>{dates ? m.range.replace("{from}", dates.from).replace("{to}", dates.to) : m.noDates}</dd>
        </div>
        <div>
          <dt>{m.left}</dt>
          <dd>{today ? left(today) : "…"}</dd>
        </div>
        <div>
          <dt>{m.people}</dt>
          <dd>{ready ? m.count.replace("{n}", String(joined)) : "…"}</dd>
        </div>
        <div>
          <dt>{m.previous}</dt>
          <dd>{m.previousNone}</dd>
        </div>
      </dl>
      <p className="small">{m.peopleNote}</p>
    </div>
  );

  function left(date: string) {
    const state = roundState(round.startsOn, date);
    switch (state.is) {
      case "unannounced":
        return m.unknown;
      case "before":
        return m.before.replace("{n}", String(state.daysUntil));
      case "running":
        return m.running.replace("{left}", String(state.left)).replace("{day}", String(state.day));
      case "ended":
        return m.ended;
    }
  }
}
