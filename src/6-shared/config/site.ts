export const SITE_NAME = "Oslonac";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const CITY = "Kragujevac";

/**
 * Linije za hitnu podršku (proverene novembar 2026).
 * Oslonac NIJE hitna služba — ovi brojevi se prikazuju svuda gde ima smisla.
 */
export const CRISIS_LINES = [
  { id: "suicide-prevention", phone: "0800 309 309", href: "tel:0800309309", hours: "24/7" },
  { id: "centar-srce", phone: "0800 300 303", href: "tel:0800300303", hours: "14–23h" },
  { id: "emergency", phone: "194", href: "tel:194", hours: "24/7" },
] as const;

export type CrisisLineId = (typeof CRISIS_LINES)[number]["id"];

/**
 * Podaci za uplatu poklon-seansi. TODO: upisati pravo pravno lice i račun
 * (proveriti sa knjigovođom ko je primalac i ko izdaje račun).
 */
export const PAYMENT_DETAILS = {
  recipient: "Oslonac [PRAVNO LICE]",
  account: "[BROJ RAČUNA]",
  model: "97",
} as const;

/** Koliko meseci važi poklon vaučer. */
export const VOUCHER_VALIDITY_MONTHS = 6;
