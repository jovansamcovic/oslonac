"use client";

import { useStoredValue } from "@/src/6-shared/hooks";

import type { Voucher } from "./types";

const KEY = "vouchers";
const EMPTY: Voucher[] = [];

/** Demo: vaučeri se čuvaju u browseru. TODO(BE): GET /me/vouchers */
export function useVouchers() {
  const [vouchers, setVouchers] = useStoredValue<Voucher[]>(KEY, EMPTY);

  const save = (voucher: Voucher) => setVouchers([voucher, ...vouchers.filter((item) => item.code !== voucher.code)]);
  const markPaid = (code: string) =>
    setVouchers(vouchers.map((item) => (item.code === code ? { ...item, status: "paid" as const } : item)));
  const find = (code: string | null | undefined) => vouchers.find((item) => item.code === code) ?? null;

  return { vouchers, save, markPaid, find };
}
