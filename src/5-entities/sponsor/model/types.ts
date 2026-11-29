import type { Locale } from "@/src/5-entities/topic";

export type Sponsor = {
  id: string;
  name: string;
  tagline: Record<Locale, string>;
  background: string;
  foreground: string;
  href?: string;
  /** Koliko razgovora je sponzor omogućio ovog meseca (fond seansi). TODO(BE): iz izveštaja fonda */
  sessionsFunded: number;
};
