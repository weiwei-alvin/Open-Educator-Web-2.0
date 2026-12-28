/** Punctuation that follows the page language (FIX-18): English pages carry
 * no fullwidth marks, Chinese pages keep theirs. */
export type Punct = { colon: string; open: string; close: string; join: string };
export const punct = (locale: string): Punct =>
  locale === "zh"
    ? { colon: "：", open: "（", close: "）", join: "、" }
    : { colon: ": ", open: " (", close: ")", join: ", " };
