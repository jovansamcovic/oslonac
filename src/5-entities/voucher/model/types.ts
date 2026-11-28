export type VoucherStatus = "awaiting-payment" | "paid";

/** Poklon seansa: neko plati razgovor kod izabranog psihologa i dobije vaučer da ga daruje. */
export type Voucher = {
  code: string;
  psychologistSlug: string;
  sessions: number;
  /** Ukupan iznos u dinarima */
  amount: number;
  dedication: string;
  createdAt: string;
  validUntil: string;
  status: VoucherStatus;
};
