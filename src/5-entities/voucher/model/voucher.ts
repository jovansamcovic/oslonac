import { PAYMENT_DETAILS, VOUCHER_VALIDITY_MONTHS } from "@/src/6-shared/config";

import type { Voucher } from "./types";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const randomBlock = (length: number) =>
  Array.from({ length }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join("");

/** npr. OSL-7K2M-94QD (bez 0/O i 1/I da se ne mešaju pri diktiranju) */
export const createVoucherCode = () => `OSL-${randomBlock(4)}-${randomBlock(4)}`;

type CreateVoucherInput = { psychologistSlug: string; pricePerSession: number; sessions: number; dedication: string };

/** TODO(BE): POST /vouchers — server dodeljuje šifru i poziv na broj. */
export function createVoucher({ psychologistSlug, pricePerSession, sessions, dedication }: CreateVoucherInput): Voucher {
  const now = new Date();
  const validUntil = new Date(now);
  validUntil.setMonth(validUntil.getMonth() + VOUCHER_VALIDITY_MONTHS);

  return {
    code: createVoucherCode(),
    psychologistSlug,
    sessions,
    amount: pricePerSession * sessions,
    dedication: dedication.trim(),
    createdAt: now.toISOString(),
    validUntil: validUntil.toISOString(),
    status: "awaiting-payment",
  };
}

/** Poziv na broj izveden iz šifre — ista šifra uvek daje isti broj. */
export function getPaymentReference(code: string) {
  const digits = Array.from(code.replace(/[^A-Z0-9]/g, ""))
    .map((char) => (char.charCodeAt(0) % 10).toString())
    .join("")
    .slice(0, 10);
  return `${digits.slice(0, 4)}-${digits.slice(4)}`;
}

export function getPaymentDetails(voucher: Voucher) {
  return {
    recipient: PAYMENT_DETAILS.recipient,
    account: PAYMENT_DETAILS.account,
    amount: voucher.amount,
    model: PAYMENT_DETAILS.model,
    reference: getPaymentReference(voucher.code),
    purpose: `Poklon seansa ${voucher.code}`,
  };
}

/** Širine crta bar-koda (1–3 px), deterministički iz šifre. Dekorativno — pravi kod je šifra. */
export function getBarcodePattern(code: string) {
  const bars: number[] = [];
  for (const char of code) {
    const value = char.charCodeAt(0);
    bars.push((value % 3) + 1, ((value >> 2) % 2) + 1, ((value >> 3) % 3) + 1);
  }
  return bars;
}
