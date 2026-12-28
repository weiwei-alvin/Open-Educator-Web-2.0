/** Feedback form fields. The three questions are the whole point; subject and contact are optional. */
export type FeedbackInput = {
  unclear: string;
  unnatural: string;
  stay: string;
  subject: string;
  contact: string;
  locale: string;
};

export const FEEDBACK_LIMITS = {
  unclear: 2000,
  unnatural: 2000,
  stay: 2000,
  subject: 100,
  contact: 200,
} as const;

export type FeedbackValidation =
  | { ok: true; value: FeedbackInput }
  | { ok: false; error: "need-one" | "too-long" | "bad-request" };

function text(value: unknown): string | null {
  if (value === undefined || value === null) return "";
  return typeof value === "string" ? value.trim() : null;
}

/** At least one of the three questions must have content; every field has a length limit. */
export function validateFeedback(body: unknown): FeedbackValidation {
  if (typeof body !== "object" || body === null) return { ok: false, error: "bad-request" };
  const raw = body as Record<string, unknown>;
  const fields = {
    unclear: text(raw.unclear),
    unnatural: text(raw.unnatural),
    stay: text(raw.stay),
    subject: text(raw.subject),
    contact: text(raw.contact),
  };
  if (Object.values(fields).some((value) => value === null)) {
    return { ok: false, error: "bad-request" };
  }
  const value = fields as Omit<FeedbackInput, "locale">;
  for (const [field, limit] of Object.entries(FEEDBACK_LIMITS)) {
    if (value[field as keyof typeof FEEDBACK_LIMITS].length > limit) {
      return { ok: false, error: "too-long" };
    }
  }
  if (!value.unclear && !value.unnatural && !value.stay) {
    return { ok: false, error: "need-one" };
  }
  const locale = raw.locale === "en" ? "en" : "zh";
  return { ok: true, value: { ...value, locale } };
}
