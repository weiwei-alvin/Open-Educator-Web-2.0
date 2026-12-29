import { Literata, Noto_Serif_TC, Source_Sans_3 } from "next/font/google";

// Fonts are downloaded at build time and served from this site.

/** Chinese titles: Noto Serif TC (FIX-27 visual convergence). */
const serifTc = Noto_Serif_TC({
  weight: ["400", "600"],
  preload: false,
  adjustFontFallback: false,
  variable: "--font-serif-tc",
});

/** English titles. */
const latinTitle = Literata({ subsets: ["latin"], variable: "--font-latin-title" });

/** English text. Chinese fonts set curly quotes full width, which breaks “can’t”. */
const latinBody = Source_Sans_3({ subsets: ["latin"], variable: "--font-latin-body" });

export const fontVariables = [serifTc, latinTitle, latinBody].map((font) => font.variable).join(" ");
