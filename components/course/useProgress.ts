"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { isUnsaved, read, subscribe, write } from "@/lib/browser-store";
import {
  mergeProgress,
  parseProgress,
  progressKey,
  storedProgress,
  withActivityIds,
  type Progress,
} from "@/lib/course/progress";
import type { Unit } from "@/lib/course/types";

export function useProgress(courseId: string, unit: Unit<string>) {
  const key = progressKey(courseId, unit.id);
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  const cannotSave = useSyncExternalStore(subscribe, () => isUnsaved(key), () => false);
  const progress = useMemo(() => parseProgress(raw, unit), [raw, unit]);
  // Merge into what is stored so answers for sections not loaded on
  // this page yet survive a save (FIX-21 on-demand sections), and stamp
  // the activity ids + content version so the stored position survives
  // steps being inserted or reordered (FIX-26).
  const save = useCallback(
    (next: Progress) =>
      write(
        key,
        JSON.stringify(
          withActivityIds(
            { ...mergeProgress(storedProgress(read(key)), next), savedAt: new Date().toISOString() },
            unit,
          ),
        ),
      ),
    [key, unit],
  );
  const clear = useCallback(() => write(key, null), [key]);
  return { progress, save, clear, cannotSave };
}
