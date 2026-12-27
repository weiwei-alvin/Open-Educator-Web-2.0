"use client";

import { useMemo, useSyncExternalStore } from "react";
import { isUnsaved, read, subscribe, write } from "@/lib/browser-store";
import { isUnreadable, parsePortfolio, PORTFOLIO_KEY, type Portfolio } from "@/lib/portfolio/record";

/** Applies a change to what is stored now, so two open tabs do not undo each other. */
export function updatePortfolio(change: (portfolio: Portfolio) => Portfolio) {
  const raw = read(PORTFOLIO_KEY);
  const before = parsePortfolio(raw);
  const after = change(before);
  if (after === before) return;
  // Never write over data this version cannot read; keep it aside instead.
  if (raw !== null && isUnreadable(raw)) write(`${PORTFOLIO_KEY}:unreadable`, raw);
  write(PORTFOLIO_KEY, JSON.stringify(after));
}

export function usePortfolio() {
  // undefined until the browser has been read, so pages do not flash an empty state.
  const raw = useSyncExternalStore(subscribe, () => read(PORTFOLIO_KEY), () => undefined);
  const cannotSave = useSyncExternalStore(subscribe, () => isUnsaved(PORTFOLIO_KEY), () => false);
  const portfolio = useMemo(() => parsePortfolio(raw ?? null), [raw]);
  return { portfolio, ready: raw !== undefined, cannotSave };
}
