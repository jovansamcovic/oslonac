
import { useLocale } from "next-intl";

/** "sr" u Intl-u podrazumeva ćirilicu — za prikaz datuma koristimo latinicu. */
const INTL_LOCALE: Record<string, string> = { sr: "sr-Latn-RS", en: "en-GB" };

export const TIME_ZONE = "Europe/Belgrade";

export function formatDate(value: string | Date, locale: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? locale, { timeZone: TIME_ZONE, ...options }).format(new Date(value));
}

export function useFormatDate() {
  const locale = useLocale();
  return (value: string | Date, options: Intl.DateTimeFormatOptions) => formatDate(value, locale, options);
}
