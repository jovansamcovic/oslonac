const INTL_LOCALE: Record<string, string> = { sr: "sr-Latn-RS", en: "en-GB" };

/** 3000 → "3.000 RSD" (sr) / "3,000 RSD" (en) */
export function formatRsd(amount: number, locale: string, fractionDigits = 0) {
  const number = new Intl.NumberFormat(INTL_LOCALE[locale] ?? locale, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
  return `${number} RSD`;
}
