/** Calm-display preferences kept in this browser: motion off, focus mode. */
export type CalmPreferences = { motionOff: boolean; focus: boolean };

export const calmKey = "oew:calm:v1";
export const defaultCalm: CalmPreferences = { motionOff: false, focus: false };

export function parseCalm(raw: string | null): CalmPreferences {
  if (!raw) return defaultCalm;
  try {
    const value = JSON.parse(raw) as Partial<CalmPreferences>;
    return { motionOff: value.motionOff === true, focus: value.focus === true };
  } catch {
    return defaultCalm;
  }
}

/** Rough minutes for the steps still ahead, two minutes a step, at least one. */
export function minutesLeft(totalSteps: number, currentStep: number, finished: boolean): number {
  if (finished) return 0;
  return Math.max(1, (totalSteps - currentStep) * 2);
}
