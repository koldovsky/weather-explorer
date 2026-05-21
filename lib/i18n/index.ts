import { en } from "./en";
import { uk } from "./uk";
import type { Locale } from "./locale";
import type { StringsTable } from "./uk";

export type { StringsTable } from "./uk";
export {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  isLocale,
  parseAcceptLanguage,
  resolveLocale,
} from "./locale";
export type { Locale } from "./locale";

export function getStrings(locale: Locale): StringsTable {
  return locale === "uk" ? uk : en;
}
