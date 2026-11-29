import type { Sponsor } from "../model/types";

/**
 * PRIMERI sponzora za demo — samo naziv kao tekst, bez logotipa.
 * Sponzor se ne predstavlja reklamom nego delom: „dm je omogućio 50 razgovora ovog meseca“.
 * Pre objave: potpisan ugovor, njihov logo i odobrenje za upotrebu.
 * Aktivni sponzor se bira preko NEXT_PUBLIC_SPONSOR (dm | rossmann | coca-cola).
 */
export const MOCK_SPONSORS: Sponsor[] = [
  {
    id: "dm",
    name: "dm",
    tagline: { sr: "Brinemo i o tvom miru", en: "Caring for your peace of mind" },
    background: "#1C1840",
    foreground: "#D8F36A",
    sessionsFunded: 50,
  },
  {
    id: "rossmann",
    name: "Rossmann",
    tagline: { sr: "Mali predah za sebe", en: "A little break for yourself" },
    background: "#1C1840",
    foreground: "#D8F36A",
    sessionsFunded: 30,
  },
  {
    id: "coca-cola",
    name: "Coca-Cola",
    tagline: { sr: "Podrška zajednici Kragujevca", en: "Supporting the Kragujevac community" },
    background: "#1C1840",
    foreground: "#D8F36A",
    sessionsFunded: 40,
  },
];

export const getActiveSponsor = (): Sponsor =>
  MOCK_SPONSORS.find((sponsor) => sponsor.id === process.env.NEXT_PUBLIC_SPONSOR) ?? MOCK_SPONSORS[0];
