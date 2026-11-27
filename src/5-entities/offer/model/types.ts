import type { SessionFormat } from "@/src/5-entities/psychologist";

export type TimeSlot = {
  id: string;
  /** ISO datum i vreme početka */
  start: string;
  durationMinutes: number;
  format: SessionFormat;
};

/** Psiholog je prihvatio zahtev i predložio termine. */
export type Offer = {
  id: string;
  requestId: string;
  psychologistSlug: string;
  slots: TimeSlot[];
  /** Kratka poruka psihologa (po jeziku) */
  message: Record<"sr" | "en", string>;
  /** Koliko se teme poklapaju sa zahtevom */
  matchScore: number;
};

export type OfferSelection = { offerId: string; slotId: string };
