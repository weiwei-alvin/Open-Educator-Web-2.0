import assert from "node:assert/strict";
import { test } from "node:test";
import { FEEDBACK_LIMITS, validateFeedback } from "../lib/feedback/validate.ts";

test("one answered question is enough, the rest may stay blank", () => {
  const result = validateFeedback({ stay: "有同路人一起試的地方。" });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value.stay, "有同路人一起試的地方。");
    assert.equal(result.value.contact, "");
    assert.equal(result.value.locale, "zh");
  }
});

test("all three questions blank is refused", () => {
  assert.deepEqual(validateFeedback({ subject: "華語", contact: "a@example.com" }), {
    ok: false,
    error: "need-one",
  });
  assert.deepEqual(validateFeedback({ unclear: "  ", unnatural: "", stay: "" }), {
    ok: false,
    error: "need-one",
  });
});

test("fields over their length limit are refused", () => {
  assert.deepEqual(
    validateFeedback({ unclear: "字".repeat(FEEDBACK_LIMITS.unclear + 1) }),
    { ok: false, error: "too-long" },
  );
  assert.deepEqual(
    validateFeedback({ stay: "好", contact: "x".repeat(FEEDBACK_LIMITS.contact + 1) }),
    { ok: false, error: "too-long" },
  );
});

test("non-string fields and non-object bodies are refused", () => {
  assert.deepEqual(validateFeedback({ unclear: 42 }), { ok: false, error: "bad-request" });
  assert.deepEqual(validateFeedback(null), { ok: false, error: "bad-request" });
  assert.deepEqual(validateFeedback("text"), { ok: false, error: "bad-request" });
});

test("values are trimmed and locale only accepts en or zh", () => {
  const result = validateFeedback({ unclear: "  這裡  ", locale: "fr" });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value.unclear, "這裡");
    assert.equal(result.value.locale, "zh");
  }
  const english = validateFeedback({ unclear: "Here.", locale: "en" });
  assert.equal(english.ok && english.value.locale, "en");
});
