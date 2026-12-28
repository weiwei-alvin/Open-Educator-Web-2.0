/** Calm-display preferences kept in this browser: motion off, focus mode. */
export type CalmPreferences = { motionOff: boolean; focus: boolean };

export const calmKey = "oew:calm:v1";
export const defaultCalm: CalmPreferences = { motionOff: false, focus: false };

export function parseCalm(raw: string | null): CalmPreferences {
  if (!raw) return defaultCalm;
  try {
    const value = JSON.parse(raw) as Partial<CalmPreferences>;
    // Focus mode is never restored from storage: every page starts with the
    // navigation visible, and focus only lasts while the teacher keeps it on.
    return { motionOff: value.motionOff === true, focus: false };
  } catch {
    return defaultCalm;
  }
}

/** Rough minutes for the steps still ahead, two minutes a step, at least one. */
export function minutesLeft(totalSteps: number, currentStep: number, finished: boolean): number {
  if (finished) return 0;
  return Math.max(1, (totalSteps - currentStep) * 2);
}

/** Minutes from the current step onward, using each step's own estimate when given. */
export function stepMinutesLeft(minutes: (number | undefined)[], currentStep: number): number | null {
  const rest = minutes.slice(currentStep);
  return rest.every((value) => typeof value === "number") ? rest.reduce((sum, value) => sum + (value ?? 0), 0) : null;
}
