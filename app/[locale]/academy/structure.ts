/** SPEC §4: numbering and grouping are fixed; names live in each language's messages/academy.ts. */
export const domains = [
  { key: "foundations", numeral: "Ⅰ", disciplines: ["01", "02", "03", "04"] },
  { key: "language", numeral: "Ⅱ", disciplines: ["05", "06", "07", "08", "09", "10"] },
  { key: "curriculum", numeral: "Ⅲ", disciplines: ["11", "12", "13", "14", "15"] },
  { key: "practice", numeral: "Ⅳ", disciplines: ["16", "17", "18"] },
  { key: "profession", numeral: "Ⅴ", disciplines: ["19", "20", "21"] },
] as const;

/**
 * SPEC §4.1 (2026-12-28): common core + field specialization.
 * The English track keeps the 21 disciplines in five domains above.
 * The Mandarin track shows the common core plus C01–C12; disciplines
 * 13–17 reach Mandarin teachers through their C09–C12 extensions.
 */
export const tracks = ["english", "mandarin"] as const;
export type Track = (typeof tracks)[number];

export const commonCore = ["01", "02", "03", "04", "06", "11", "12", "18", "19", "20", "21"] as const;
export const englishSpecialization = ["05", "07", "08", "09", "10"] as const;
export const mandarinSpecialization = [
  "C01", "C02", "C03", "C04", "C05", "C06",
  "C07", "C08", "C09", "C10", "C11", "C12",
] as const;

/**
 * Mandarin track in the same five domains as the English track:
 * common core 11 + Mandarin specialization C01–C12 = 23.
 * C09–C11 extend disciplines 13–15 (materials, assessment, digital),
 * C12 extends 16–17 (classroom management, differentiation).
 */
export const mandarinDomains = [
  { key: "foundations", numeral: "Ⅰ", disciplines: ["01", "02", "03", "04"] },
  { key: "language", numeral: "Ⅱ", disciplines: ["06", "C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08"] },
  { key: "curriculum", numeral: "Ⅲ", disciplines: ["11", "12", "C09", "C10", "C11"] },
  { key: "practice", numeral: "Ⅳ", disciplines: ["18", "C12"] },
  { key: "profession", numeral: "Ⅴ", disciplines: ["19", "20", "21"] },
] as const;

/** SPEC §5.4. The course file says which discipline it belongs to. */
export const firstCourseId = "teaching-present-perfect";
