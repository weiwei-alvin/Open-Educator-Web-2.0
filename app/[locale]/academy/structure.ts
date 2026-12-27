/** SPEC §4: numbering and grouping are fixed; names live in each language's messages/academy.ts. */
export const domains = [
  { key: "foundations", numeral: "Ⅰ", disciplines: ["01", "02", "03", "04"] },
  { key: "language", numeral: "Ⅱ", disciplines: ["05", "06", "07", "08", "09", "10"] },
  { key: "curriculum", numeral: "Ⅲ", disciplines: ["11", "12", "13", "14", "15"] },
  { key: "practice", numeral: "Ⅳ", disciplines: ["16", "17", "18"] },
  { key: "profession", numeral: "Ⅴ", disciplines: ["19", "20", "21"] },
] as const;

/** SPEC §5.4. The course file says which discipline it belongs to. */
export const firstCourseId = "teaching-present-perfect";
