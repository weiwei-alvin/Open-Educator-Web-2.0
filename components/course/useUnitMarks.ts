"use client";

import { useMemo, useSyncExternalStore } from "react";
import { read, subscribe } from "@/lib/browser-store";
import { parseProgress, progressKey } from "@/lib/course/progress";
import type { Unit } from "@/lib/course/types";
import type { UnitMark } from "@/lib/portfolio/practice";

/** Which of a course's units this browser has started and finished. */
export function useUnitMarks(courseId: string, units: Unit<string>[]): UnitMark[] {
  // A string, because the snapshot has to stay equal while nothing changes.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(readUnitMarks(courseId, units)),
    () => JSON.stringify(units.map((unit) => mark(unit, null))),
  );
  return useMemo(() => JSON.parse(snapshot), [snapshot]);
}

/** The same, read once. For event handlers. */
export const readUnitMarks = (courseId: string, units: Unit<string>[]): UnitMark[] =>
  units.map((unit) => mark(unit, read(progressKey(courseId, unit.id))));

function mark(unit: Unit<string>, raw: string | null): UnitMark {
  const { reached, choices, finished, finishedAt } = parseProgress(raw, unit);
  return { id: unit.id, started: finished || reached > 0 || Object.keys(choices).length > 0, finished, finishedAt };
}
