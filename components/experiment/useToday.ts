"use client";

import { useSyncExternalStore } from "react";
import { fileDate } from "@/lib/download";
import { taipeiDate } from "@/lib/experiment/round";

function subscribe(listener: () => void) {
  const timer = setInterval(listener, 60_000);
  document.addEventListener("visibilitychange", listener);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", listener);
  };
}

/** Today in Taipei; null in the prebuilt page, which can't know when it will be read. */
export const useToday = () => useSyncExternalStore<string | null>(subscribe, () => taipeiDate(new Date()), () => null);

/** Today where the teacher is, which lesson days follow. */
export const useLocalToday = () => useSyncExternalStore<string | null>(subscribe, () => fileDate(), () => null);
