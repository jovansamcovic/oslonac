import type { SessionFormat } from "@/src/5-entities/psychologist";

/** Zakazan termin — besplatan (iz prihvaćenog zahteva) ili plaćen (direktno sa liste). */
export type Booking = {
  id: string;
  psychologistSlug: string;
  start: string;
  durationMinutes: number;
  format: SessionFormat;
  paid: boolean;
  /** Cena u dinarima (samo plaćene) */
  price?: number;
};
