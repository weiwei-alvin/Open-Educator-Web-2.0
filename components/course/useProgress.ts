"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { parseProgress, progressKey, type Progress } from "@/lib/course/progress";
import type { Unit } from "@/lib/course/types";

const listeners = new Set<() => void>();
/** Holds progress for this visit when the browser refuses to store it. */
const unsaved = new Map<string, string | null>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function read(key: string): string | null {
  if (unsaved.has(key)) return unsaved.get(key) ?? null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    unsaved.delete(key);
  } catch {
    unsaved.set(key, value);
  }
  listeners.forEach((listener) => listener());
}

export function useProgress(courseId: string, unit: Unit<string>) {
  const key = progressKey(courseId, unit.id);
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  const cannotSave = useSyncExternalStore(subscribe, () => unsaved.has(key), () => false);
  const progress = useMemo(() => parseProgress(raw, unit), [raw, unit]);
  const save = useCallback((next: Progress) => write(key, JSON.stringify(next)), [key]);
  const clear = useCallback(() => write(key, null), [key]);
  return { progress, save, clear, cannotSave };
}
