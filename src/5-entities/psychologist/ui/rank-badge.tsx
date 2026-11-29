import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";

import { getRank, RANK_COLORS } from "../model/rank";

type RankBadgeProps = {
  freeSessions: number;
  /** "icon" — mala medalja pored imena; "sticker" — velika zakošena medalja na avataru; "pill" — pečat sa nazivom */
  variant?: "icon" | "sticker" | "pill";
  className?: string;
};

/** Medalja = znak Oslonca (lopta na polukrugu) u bojama ranga. */
function Medal({ ball, base, className }: { ball: string; base: string; className?: string }) {
  return (
    <svg viewBox="0 0 44 40" aria-hidden="true" className={className}>
      <circle cx="22" cy="13" r="10" fill={ball} />
      <path d="M2 23h40a20 17 0 0 1-40 0z" fill={base} />
    </svg>
  );
}

export function RankBadge({ freeSessions, variant = "icon", className }: RankBadgeProps) {
  const t = useTranslations("Rank");
  const { current } = getRank(freeSessions);
  if (!current) return null;

  const colors = RANK_COLORS[current.id];
  const label = t("aria", { rank: t(`levels.${current.id}`), count: freeSessions });

  if (variant === "pill") {
    return (
      <span className={cn("stamp", className)} style={{ background: colors.soft, color: colors.ink }}>
        <Medal ball={colors.fill} base={colors.ink} className="h-3.5 w-4" />
        {t(`levels.${current.id}`)}
      </span>
    );
  }

  if (variant === "sticker") {
    return (
      <span
        role="img"
        aria-label={label}
        className={cn("grid size-14 -rotate-12 place-items-center rounded-full border-[3px] border-[var(--cream)]", className)}
        style={{ background: colors.soft }}
      >
        <Medal ball={colors.fill} base={colors.ink} className="h-7 w-8" />
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={cn("grid size-5 shrink-0 place-items-center rounded-full", className)}
      style={{ background: colors.soft }}
    >
      <Medal ball={colors.fill} base={colors.ink} className="h-2.5 w-3" />
    </span>
  );
}
