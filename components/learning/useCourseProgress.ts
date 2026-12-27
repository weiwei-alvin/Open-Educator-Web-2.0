"use client";

import { useMemo, useSyncExternalStore } from "react";
import { read, subscribe } from "@/lib/browser-store";
import { parseProgress, progressKey, type Progress } from "@/lib/course/progress";
import type { Unit } from "@/lib/course/types";

/** The teacher's place in each of these units, by unit id. */
export function useCourseProgress(courseId: string, units: Unit<string>[]): Record<string, Progress> {
  // A string, because the snapshot has to stay equal while nothing changes.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(units.map(({ id }) => read(progressKey(courseId, id)))),
    () => "[]",
  );
  return useMemo(() => {
    const raw: (string | null)[] = JSON.parse(snapshot);
    return Object.fromEntries(units.map((unit, i) => [unit.id, parseProgress(raw[i] ?? null, unit)]));
  }, [snapshot, units]);
}
