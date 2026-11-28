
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

const RELATIVE_STEPS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["minute", 60],
  ["hour", 24],
  ["day", 7],
  ["week", 4.35],
  ["month", 12],
  ["year", Infinity],
];

/** „pre 5 minuta“ / „5 minutes ago“ */
export function formatRelative(value: string | Date, locale: string, now: Date = new Date()) {
  let amount = (new Date(value).getTime() - now.getTime()) / 60_000;
  const rtf = new Intl.RelativeTimeFormat(INTL_LOCALE[locale] ?? locale, { numeric: "auto" });
  for (const [unit, size] of RELATIVE_STEPS) {
    if (Math.abs(amount) < size) return rtf.format(Math.round(amount), unit);
    amount /= size;
  }
  return rtf.format(Math.round(amount), "year");
}
