"use client";

import { useEffect, useState } from "react";
import type { Messages } from "@/lib/i18n";

/** Optional, pressure-free timer: start it only if it helps. */
export function StepTimer({ messages: m }: { messages: Messages["course"]["timer"] }) {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    if (seconds === null || seconds <= 0) return;
    const id = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);
  const label =
    seconds === null
      ? m.start
      : seconds <= 0
        ? m.done
        : m.left.replace("{m}", String(Math.floor(seconds / 60))).replace("{s}", String(seconds % 60).padStart(2, "0"));
  return (
    <span className="action-row">
      <button type="button" className="btn-secondary" onClick={() => setSeconds(seconds === null ? 300 : null)}>
        {seconds === null ? m.start : m.stop}
      </button>
      {seconds !== null && (
        <span role="status" className="muted small">
          {label}
        </span>
      )}
    </span>
  );
}
