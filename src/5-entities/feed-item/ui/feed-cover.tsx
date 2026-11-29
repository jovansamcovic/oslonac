import { useLocale } from "next-intl";

import { cn } from "@/src/6-shared/lib";

import { pickLocale } from "../model/selectors";
import type { CoverTone, FeedCover as FeedCoverData } from "../model/types";

/** Brend tonovi „slike“ objave — sve kombinacije imaju kontrast ≥ 4.5:1. */
export const COVER_TONES: Record<CoverTone, string> = {
  sage: "bg-[var(--lilac)] text-[var(--night)]",
  navy: "bg-[var(--night)] text-[var(--cream)]",
  teal: "bg-[var(--lime)] text-[var(--night)]",
  sand: "bg-[var(--sand-deep)] text-[var(--night)]",
  lilac: "bg-[var(--sky)] text-[var(--night)]",
  clay: "bg-[var(--ember)] text-[var(--night)]",
};

/** „Slika“ objave — u fokusu, u obliku LUKA (prepoznatljiv oblik brenda). */
export function FeedCover({ cover }: { cover: FeedCoverData }) {
  const locale = useLocale();

  if (cover.imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- TODO(BE): next/image kada slike dolaze sa CDN-a
      <img src={cover.imageUrl} alt={pickLocale(cover.headline, locale)} className="shape-arch-wide aspect-[4/5] w-full object-cover" />
    );
  }

  return (
    <div className={cn("shape-arch-wide flex aspect-[4/5] w-full flex-col items-center justify-between px-6 pb-6 pt-[22%] text-center sm:px-10", COVER_TONES[cover.tone])}>
      <span className="text-xs font-bold uppercase tracking-[0.14em]">{pickLocale(cover.kicker, locale)}</span>
      <p className="font-display text-[clamp(1.6rem,7.5vw,2.4rem)] leading-[1.02] text-balance">{pickLocale(cover.headline, locale)}</p>
      <span className="text-sm font-semibold">{cover.footnote ? pickLocale(cover.footnote, locale) : "\u00A0"}</span>
    </div>
  );
}
