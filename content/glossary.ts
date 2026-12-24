/**
 * Terms used across UI and courses (SPEC §9: single source).
 * Pages show one language at a time, so the pairs are not printed side by side;
 * tests/course-content.test.ts checks that both languages of a text use the same term.
 */
export const glossary = [
  { zh: "現在完成式", en: "present perfect" },
  { zh: "逆向設計", en: "backward design" },
  { zh: "選擇題", en: "multiple-choice" },
  { zh: "自由寫作", en: "free writing" },
  { zh: "目標", en: "goal" },
  { zh: "證據", en: "evidence" },
  { zh: "練習", en: "practice" },
  { zh: "錯位", en: "misalignment" },
] as const;
