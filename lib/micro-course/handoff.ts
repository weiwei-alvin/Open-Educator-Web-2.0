import { FROM_CALLER, message, readMessage, startErrors } from "../../agent/shared/handoff.js";
import type { Handback } from "./handback.ts";
import type { Hypothesis } from "../portfolio/record.ts";

/** What the demo caller passes on after the teacher has read and confirmed it. */
export type Start = {
  language: "zh" | "en";
  mode: "agent" | "scripted";
  unit_id: "unit-1";
  difficulty: string;
  evidence: string;
  hypotheses: Hypothesis[];
};

const KEY = "oew:handoff";
/** The caller stays reachable for as long as this tab is open, across pages and reloads. */
type Return = { id: string; record: string };
let memory: Return | null = null;

export const cameFromCaller = () => new URLSearchParams(location.search).get("from") === FROM_CALLER;

const opener = (): Window | null => (window.opener && !window.opener.closed ? window.opener : null);

/** Asks the page that opened this one for its content. Calls back once, with null when none comes. */
export function receiveStart(origin: string, onResult: (result: { id: string; start: Start } | null) => void) {
  const source = opener();
  const finish = (result: { id: string; start: Start } | null) => {
    stop();
    onResult(result);
  };
  const listen = (event: MessageEvent) => {
    const data = readMessage(event, { origin, source });
    if (data?.type !== "start" || typeof data.id !== "string") return;
    finish(startErrors(data.start).length === 0 ? { id: data.id, start: data.start } : null);
  };
  const timer = setTimeout(() => finish(null), source ? 4000 : 0);
  const stop = () => {
    clearTimeout(timer);
    window.removeEventListener("message", listen);
  };
  window.addEventListener("message", listen);
  source?.postMessage(message("ready"), origin);
  return stop;
}

export function rememberReturn(id: string, record: string) {
  memory = { id, record };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    // Kept in memory until the page is reloaded.
  }
}

/** The handoff that started this record, while the page it came from is still open. */
export function returnFor(record: string): string | null {
  if (!opener()) return null;
  let saved = memory;
  try {
    saved ??= JSON.parse(sessionStorage.getItem(KEY) ?? "null");
  } catch {
    // Nothing usable was stored.
  }
  return saved?.record === record ? saved.id : null;
}

/** Resolves to true only when the caller says it has accepted the summary. */
export function sendHandback(origin: string, id: string, handback: Handback): Promise<boolean> {
  const source = opener();
  if (!source) return Promise.resolve(false);
  return new Promise((resolve) => {
    const finish = (ok: boolean) => {
      clearTimeout(timer);
      window.removeEventListener("message", listen);
      resolve(ok);
    };
    const listen = (event: MessageEvent) => {
      const data = readMessage(event, { origin, source });
      if (data?.type === "handback-received" && data.id === id) finish(data.ok === true);
    };
    const timer = setTimeout(() => finish(false), 4000);
    window.addEventListener("message", listen);
    source.postMessage(message("handback", { id, handback }), origin);
  });
}
