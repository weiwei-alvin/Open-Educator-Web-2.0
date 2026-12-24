import { Iansui, Literata, Source_Sans_3 } from "next/font/google";

// Fonts are downloaded at build time and served from this site.

/** Chinese titles: a Kai style that follows Taiwan's Ministry of Education glyph forms. */
const kai = Iansui({
  weight: "400",
  preload: false,
  adjustFontFallback: false,
  variable: "--font-kai",
});

/** English titles. */
const latinTitle = Literata({ subsets: ["latin"], variable: "--font-latin-title" });

/** English text. Chinese fonts set curly quotes full width, which breaks “can’t”. */
const latinBody = Source_Sans_3({ subsets: ["latin"], variable: "--font-latin-body" });

export const fontVariables = [kai, latinTitle, latinBody].map((font) => font.variable).join(" ");
