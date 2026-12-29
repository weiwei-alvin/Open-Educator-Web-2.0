"use client";

import { useMemo, useSyncExternalStore } from "react";
import { read, subscribe } from "@/lib/browser-store";
import { progressKey, progressMark } from "@/lib/course/progress";
import type { UnitMark } from "@/lib/portfolio/practice";

/**
 * Which of a course's units this browser has started and finished.
 * Takes bare unit ids: the marks are read from saved progress alone, so
 * no page has to ship every unit's content to compute them (FIX-21).
 */
export function useUnitMarks(courseId: string, unitIds: readonly string[]): UnitMark[] {
  // A string, because the snapshot has to stay equal while nothing changes.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(readUnitMarks(courseId, unitIds)),
    () => JSON.stringify(unitIds.map((id) => progressMark(id, null))),
  );
  return useMemo(() => JSON.parse(snapshot), [snapshot]);
}

/** The same, read once. For event handlers. */
export const readUnitMarks = (courseId: string, unitIds: readonly string[]): UnitMark[] =>
  unitIds.map((id) => progressMark(id, read(progressKey(courseId, id))));
