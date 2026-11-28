import type { Sponsor } from "../model/types";

/**
 * PRIMERI sponzora za demo — samo naziv kao tekst, bez logotipa.
 * Pre objave: potpisan ugovor, njihov logo i odobrenje za upotrebu.
 * Aktivni sponzor se bira preko NEXT_PUBLIC_SPONSOR (dm | rossmann | coca-cola).
 */
export const MOCK_SPONSORS: Sponsor[] = [
  {
    id: "dm",
    name: "dm drogerie markt",
    tagline: { sr: "Brinemo i o tvom miru", en: "Caring for your peace of mind" },
    background: "#0B3B73",
    foreground: "#FFFFFF",
  },
  {
    id: "rossmann",
    name: "Rossmann",
    tagline: { sr: "Mali predah za sebe", en: "A little break for yourself" },
    background: "#A3102A",
    foreground: "#FFFFFF",
  },
  {
    id: "coca-cola",
    name: "Coca-Cola",
    tagline: { sr: "Podrška zajednici Kragujevca", en: "Supporting the Kragujevac community" },
    background: "#1B1B1B",
    foreground: "#FFFFFF",
  },
];

export const getActiveSponsor = (): Sponsor =>
  MOCK_SPONSORS.find((sponsor) => sponsor.id === process.env.NEXT_PUBLIC_SPONSOR) ?? MOCK_SPONSORS[0];
