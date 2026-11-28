import { useLocale } from "next-intl";

import { cn } from "@/src/6-shared/lib";

import { pickLocale } from "../model/selectors";
import type { CoverTone, FeedCover as FeedCoverData } from "../model/types";

/** Pozadina / tekst — sve kombinacije imaju kontrast ≥ 4.5:1. */
export const COVER_TONES: Record<CoverTone, string> = {
  sage: "bg-[#DCEBE3] text-[#173A2C]",
  navy: "bg-[#22355C] text-white",
  teal: "bg-[var(--teal)] text-[var(--cream)]",
  sand: "bg-[#F1E3CC] text-[#4A3220]",
  lilac: "bg-[#ECE8F3] text-[#2B2760]",
  clay: "bg-[#F6DFD3] text-[#6E2F17]",
};

/** „Slika“ objave — u fokusu, kvadratna, preko cele širine kartice. */
export function FeedCover({ cover }: { cover: FeedCoverData }) {
  const locale = useLocale();

  if (cover.imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- TODO(BE): next/image kada slike dolaze sa CDN-a
      <img src={cover.imageUrl} alt={pickLocale(cover.headline, locale)} className="aspect-square w-full object-cover" />
    );
  }

  return (
    <div className={cn("flex aspect-square w-full flex-col justify-between p-7 sm:p-9", COVER_TONES[cover.tone])}>
      <span className="text-xs font-bold uppercase tracking-[0.14em] opacity-85">{pickLocale(cover.kicker, locale)}</span>
      <p className="font-display text-[clamp(1.75rem,7vw,2.5rem)] leading-[1.1] text-balance">{pickLocale(cover.headline, locale)}</p>
      <span className="text-sm font-medium opacity-90">{cover.footnote ? pickLocale(cover.footnote, locale) : " "}</span>
    </div>
  );
}
