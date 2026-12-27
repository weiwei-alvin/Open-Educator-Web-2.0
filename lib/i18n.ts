import { en } from "@/messages/en";
import { zh } from "@/messages/zh";
import { untranslatedMarker, withFallback } from "./fallback";
import { defaultLocale, isLocale, type Locale } from "./locale";

export type Messages = typeof zh;

const dictionaries: Record<Locale, Messages> = {
  zh,
  en: withFallback(zh, en, untranslatedMarker),
};

export function getMessages(locale: string): Messages {
  return dictionaries[isLocale(locale) ? locale : defaultLocale];
}
