import { useTranslations } from "next-intl";

import type { Sponsor } from "../model/types";

/** Traka sponzora: Noć pozadina, lipa tekst — sponzor se vidi kroz broj omogućenih razgovora. */
export function SponsorStrip({ sponsor }: { sponsor: Sponsor }) {
  const t = useTranslations("Sponsor");

  const content = (
    <>
      <span className="min-w-0 truncate font-semibold">{t("funded", { name: sponsor.name, count: sponsor.sessionsFunded })}</span>
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--cream)]/80">{t("label")}</span>
    </>
  );

  const className = "flex h-10 items-center justify-between gap-3 px-4 text-xs sm:justify-center sm:gap-6";
  const style = { background: sponsor.background, color: sponsor.foreground };

  return sponsor.href ? (
    <a href={sponsor.href} target="_blank" rel="noopener sponsored" className={className} style={style}>{content}</a>
  ) : (
    <div className={className} style={style}>{content}</div>
  );
}
