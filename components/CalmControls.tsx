"use client";

import { useEffect, useSyncExternalStore } from "react";
import { read, subscribe, write } from "@/lib/browser-store";
import { calmKey, parseCalm, type CalmPreferences } from "@/lib/preferences";

export function useCalm() {
  const raw = useSyncExternalStore(subscribe, () => read(calmKey), () => null);
  const calm = parseCalm(raw);
  const setCalm = (next: CalmPreferences) => write(calmKey, JSON.stringify(next));
  useEffect(() => {
    document.documentElement.dataset.motion = calm.motionOff ? "off" : "on";
    document.body.classList.toggle("focus-mode", calm.focus);
  }, [calm.motionOff, calm.focus]);
  return { calm, setCalm };
}

/** One switch to stop all motion, kept in this browser. */
export function MotionToggle({ label }: { label: string }) {
  const { calm, setCalm } = useCalm();
  return (
    <button
      type="button"
      className="btn-secondary"
      aria-pressed={calm.motionOff}
      onClick={() => setCalm({ ...calm, motionOff: !calm.motionOff })}
    >
      {label}
    </button>
  );
}

/** Focus mode: hide the site menu and side paths, keep only the task. */
export function FocusToggle({ label }: { label: string }) {
  const { calm, setCalm } = useCalm();
  return (
    <button
      type="button"
      className="btn-secondary"
      aria-pressed={calm.focus}
      onClick={() => setCalm({ ...calm, focus: !calm.focus })}
    >
      {label}
    </button>
  );
}
