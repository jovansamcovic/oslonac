import { useLocale, useTranslations } from "next-intl";

import type { Sponsor } from "../model/types";

/** Traka sponzora — tekstualna, bez logotipa dok ne stigne odobrenje. */
export function SponsorStrip({ sponsor }: { sponsor: Sponsor }) {
  const t = useTranslations("Sponsor");
  const locale = useLocale() as "sr" | "en";

  const content = (
    <>
      <span className="truncate font-bold tracking-[0.02em]">{sponsor.name}</span>
      <span className="hidden truncate opacity-90 min-[360px]:inline">{sponsor.tagline[locale]}</span>
      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] opacity-85">{t("label")}</span>
    </>
  );

  const className = "flex h-10 items-center justify-between gap-3 px-4 text-xs sm:justify-center sm:gap-6";
  const style = { background: sponsor.background, color: sponsor.foreground };

  return sponsor.href ? (
    <a href={sponsor.href} target="_blank" rel="noopener sponsored" className={className} style={style}>{content}</a>
  ) : (
    <div className={className} style={style} aria-label={t("aria", { name: sponsor.name })}>{content}</div>
  );
}
