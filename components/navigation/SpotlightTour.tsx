"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Messages } from "@/lib/i18n";
import { clampTourPopover, TOUR_ANCHORS, type TourRect, type TourSize } from "@/lib/navigation";
import styles from "./SpotlightTour.module.css";

type Rect = TourRect;

const PAD = 8;
/** Matches the popover CSS width cap; height is an estimate until measured. */
const POPOVER_ESTIMATE: TourSize = { width: 320, height: 280 };

// Measure before paint on the client so the first frame is already clamped;
// on the server there is nothing to measure (the tour renders null there).
const useMeasureEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Spotlight step tour (native, no dependency). Highlights real elements by
 * data-tour anchor; missing anchors are skipped so there is never a blank
 * mask. The popover sits below the target when there is room, above it
 * otherwise, and is always clamped inside the viewport (FIX-17): step 1
 * highlights the whole two-door block, taller than a phone screen, so
 * neither side fits and the popover overlaps the block's lower part
 * instead of landing off-screen.
 */
export function SpotlightTour({
  messages: m,
  onClose,
}: {
  messages: Messages["navigation"]["tour"];
  /** completed=true on finish, false on skip/Escape. */
  onClose: (completed: boolean) => void;
}) {
  const steps = useMemo(
    () =>
      TOUR_ANCHORS.map((anchor, index) => ({ anchor, copy: m.steps[index] })).filter(
        (step) => step.copy && document.querySelector(`[data-tour="${step.anchor}"]`),
      ),
    [m],
  );
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [popoverSize, setPopoverSize] = useState<TourSize>(POPOVER_ESTIMATE);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closed = useRef(false);

  const close = useCallback(
    (completed: boolean) => {
      if (closed.current) return;
      closed.current = true;
      onClose(completed);
    },
    [onClose],
  );

  const measure = useCallback(() => {
    const step = steps[index];
    if (!step) return;
    const el = document.querySelector(`[data-tour="${step.anchor}"]`);
    if (!el) {
      // Anchor vanished mid-tour: skip it rather than show a blank mask.
      if (index < steps.length - 1) setIndex(index + 1);
      else close(false);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
  }, [steps, index, close]);

  // Scroll the target into view, then keep the spotlight glued to it.
  useEffect(() => {
    const step = steps[index];
    if (!step) {
      close(false);
      return;
    }
    const el = document.querySelector(`[data-tour="${step.anchor}"]`);
    if (!el) {
      const raf = window.requestAnimationFrame(measure);
      return () => window.cancelAnimationFrame(raf);
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    const timer = window.setTimeout(measure, reduced ? 0 : 350);
    const raf = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, [steps, index, measure, close]);

  useEffect(() => {
    popoverRef.current?.focus();
  }, [index]);

  // Clamp with the popover's real size, not a guess: measure after every
  // render (step change, scroll, resize) before paint, and watch for size
  // changes that come without a render (webfont swap, wrapped nav row).
  const measurePopover = useCallback(() => {
    const el = popoverRef.current;
    if (!el) return;
    const size = { width: el.offsetWidth, height: el.offsetHeight };
    setPopoverSize((prev) =>
      Math.abs(prev.width - size.width) > 0.5 || Math.abs(prev.height - size.height) > 0.5
        ? size
        : prev,
    );
  }, []);
  useMeasureEffect(measurePopover);
  const popoverMounted = rect !== null;
  useEffect(() => {
    const el = popoverRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measurePopover);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measurePopover, popoverMounted]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(false);
      else if (event.key === "ArrowRight") setIndex((i) => Math.min(i + 1, steps.length - 1));
      else if (event.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, steps.length]);

  if (!steps.length || !rect) return null;
  const step = steps[index];
  const last = index === steps.length - 1;
  const viewport: TourSize =
    typeof window === "undefined"
      ? { width: 400, height: 800 }
      : { width: window.innerWidth, height: window.innerHeight };
  // Gap clears the spotlight ring (PAD) plus the 12px viewport margin.
  const popoverPos = clampTourPopover({
    target: rect,
    popover: popoverSize,
    viewport,
    margin: 12,
    gap: PAD + 12,
  });

  return (
    <div className={styles.root} role="dialog" aria-modal="true" aria-label={m.label}>
      <div
        className={styles.spotlight}
        style={{
          top: rect.top - PAD,
          left: rect.left - PAD,
          width: rect.width + PAD * 2,
          height: rect.height + PAD * 2,
        }}
        aria-hidden="true"
      />
      <div
        ref={popoverRef}
        tabIndex={-1}
        className={styles.popover}
        style={{ top: popoverPos.top, left: popoverPos.left }}
      >
        <p className={styles.stepOf}>
          {m.stepOf.replace("{n}", String(index + 1)).replace("{m}", String(steps.length))}
        </p>
        <h3>{step.copy.title}</h3>
        <p>{step.copy.body}</p>
        <div className={styles.dots} aria-hidden="true">
          {steps.map((s, i) => (
            <span key={s.anchor} className={i === index ? styles.dotOn : styles.dot} />
          ))}
        </div>
        <div className={styles.nav}>
          <button type="button" className="btn-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            {m.previous}
          </button>
          {!last ? (
            <button type="button" className="btn-primary" onClick={() => setIndex(index + 1)}>
              {m.next}
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={() => close(true)}>
              {m.finish}
            </button>
          )}
          <button type="button" className={styles.skip} onClick={() => close(false)}>
            {m.skip}
          </button>
        </div>
      </div>
    </div>
  );
}
