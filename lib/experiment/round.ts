import { round1, type Round } from "../../content/experiments/round-1.ts";
import { localize } from "../course/localize.ts";

export const rounds: Round[] = [round1];
/** The round shown on the home page and in the studio. */
export const currentRound = round1;
export const roundDays = 14;

export function getRound(id: string, locale: "zh" | "en"): Round<string> | undefined {
  const round = rounds.find((item) => item.id === id);
  return round && localize<Round<string>>(round, locale);
}

export type RoundState =
  | { is: "unannounced" }
  | { is: "before"; daysUntil: number }
  /** `day` is 1 to 14; `left` counts today. */
  | { is: "running"; day: number; left: number }
  | { is: "ended" };

const dayMs = 86_400_000;

/** Rounds follow the calendar in Taipei, wherever the reader is. */
export const taipeiDate = (now: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(now);

/** Both dates as YYYY-MM-DD. */
export function roundState(startsOn: string | null, today: string): RoundState {
  if (startsOn === null) return { is: "unannounced" };
  const day = (Date.parse(today) - Date.parse(startsOn)) / dayMs + 1;
  if (day < 1) return { is: "before", daysUntil: 1 - day };
  if (day > roundDays) return { is: "ended" };
  return { is: "running", day, left: roundDays - day + 1 };
}

export function roundDates(startsOn: string, locale: "zh" | "en"): { from: string; to: string } {
  const show = (time: number) =>
    new Date(time).toLocaleDateString(locale === "zh" ? "zh-TW" : "en", { dateStyle: "long", timeZone: "UTC" });
  const first = Date.parse(startsOn);
  return { from: show(first), to: show(first + (roundDays - 1) * dayMs) };
}
