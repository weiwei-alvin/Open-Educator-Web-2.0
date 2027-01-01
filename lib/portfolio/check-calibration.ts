import { checkIds, type Check, type CheckId } from "./checks.ts";
import { isObject, text } from "./read.ts";
import { sheetFields, type SheetField } from "./record.ts";

/**
 * The teacher's "this reminder does not apply" marks (D-17).
 * Kept only in this browser under its own `oew:` key, so it rides along in
 * the site backup and can be reviewed when the fixed rules are calibrated.
 * Nothing here is sent anywhere, and no mark changes a rule for anyone else:
 * a dismissed reminder stays hidden only while it is triggered by the same
 * words in the same field; different trigger words bring it back.
 */
export const CALIBRATION_KEY = "oew:check-calibration:v1";
export const CALIBRATION_SCHEMA = "oew.check-calibration/0.1";

export type Dismissal = {
  check: CheckId;
  field: SheetField;
  /** Trigger words at the time of marking; the reminder returns if they change. */
  matched: string[];
  /** How many times the teacher has marked this exact reminder not applicable. */
  count: number;
  last_at: string;
};

export type Calibration = { schema: typeof CALIBRATION_SCHEMA; dismissals: Dismissal[] };

export const emptyCalibration: Calibration = { schema: CALIBRATION_SCHEMA, dismissals: [] };

const signature = (check: Pick<Check, "id" | "field" | "matched">) =>
  [check.id, check.field, ...check.matched.map((word) => word.toLowerCase())].join("\n");

export function isDismissed(calibration: Calibration, check: Check): boolean {
  const wanted = signature(check);
  return calibration.dismissals.some(
    (item) => signature({ id: item.check, field: item.field, matched: item.matched }) === wanted,
  );
}

/** The reminders still to show, after the teacher's own marks. */
export function visibleChecks(checks: Check[], calibration: Calibration): Check[] {
  return checks.filter((check) => !isDismissed(calibration, check));
}

export function dismissCheck(calibration: Calibration, check: Check, now = new Date()): Calibration {
  const wanted = signature(check);
  const existing = calibration.dismissals.find(
    (item) => signature({ id: item.check, field: item.field, matched: item.matched }) === wanted,
  );
  if (existing) {
    return {
      ...calibration,
      dismissals: calibration.dismissals.map((item) =>
        item === existing ? { ...item, count: item.count + 1, last_at: now.toISOString() } : item,
      ),
    };
  }
  return {
    ...calibration,
    dismissals: [
      ...calibration.dismissals,
      { check: check.id, field: check.field, matched: check.matched, count: 1, last_at: now.toISOString() },
    ],
  };
}

/** Marks per rule, for reviewing which fixed rules misfire for this teacher. */
export function calibrationSummary(calibration: Calibration): {
  total: number;
  byCheck: Partial<Record<CheckId, number>>;
} {
  const byCheck: Partial<Record<CheckId, number>> = {};
  let total = 0;
  for (const { check, count } of calibration.dismissals) {
    byCheck[check] = (byCheck[check] ?? 0) + count;
    total += count;
  }
  return { total, byCheck };
}

/** Reads stored marks, dropping anything that does not fit; unreadable data reads as no marks. */
export function parseCalibration(raw: string | null): Calibration {
  if (raw === null) return emptyCalibration;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return emptyCalibration;
  }
  if (!isObject(data) || data.schema !== CALIBRATION_SCHEMA || !Array.isArray(data.dismissals)) {
    return emptyCalibration;
  }
  const dismissals = data.dismissals.flatMap((item): Dismissal[] => {
    if (!isObject(item)) return [];
    const check = checkIds.find((id) => id === item.check);
    const field = sheetFields.find((name) => name === item.field);
    if (!check || !field || !Array.isArray(item.matched)) return [];
    const matched = item.matched.filter((word): word is string => typeof word === "string");
    const count = typeof item.count === "number" && item.count > 0 ? Math.floor(item.count) : 1;
    return [{ check, field, matched, count, last_at: text(item.last_at) }];
  });
  return { schema: CALIBRATION_SCHEMA, dismissals };
}
