import { Trophy } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";

import { getRank, RANK_COLORS } from "../model/rank";

type RankBadgeProps = {
  freeSessions: number;
  /** "icon" — mali pehar pored imena; "sticker" — veliki zakošen stiker na avataru; "pill" — natpis */
  variant?: "icon" | "sticker" | "pill";
  className?: string;
};

export function RankBadge({ freeSessions, variant = "icon", className }: RankBadgeProps) {
  const t = useTranslations("Rank");
  const { current } = getRank(freeSessions);
  if (!current) return null;

  const colors = RANK_COLORS[current.id];
  const label = t("aria", { rank: t(`levels.${current.id}`), count: freeSessions });

  if (variant === "pill") {
    return (
      <span
        className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.08em]", className)}
        style={{ background: colors.soft, color: colors.ink, borderColor: colors.fill }}
      >
        <Trophy className="size-3.5" aria-hidden="true" />
        {t(`levels.${current.id}`)}
      </span>
    );
  }

  if (variant === "sticker") {
    return (
      <span
        role="img"
        aria-label={label}
        className={cn("grid size-11 -rotate-12 place-items-center rounded-full border-[3px] border-white shadow-[0_3px_8px_rgba(0,0,0,0.18)]", className)}
        style={{ background: colors.soft }}
      >
        <Trophy className="size-6" style={{ color: colors.ink, fill: colors.fill }} aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={cn("grid size-5 shrink-0 place-items-center rounded-full border", className)}
      style={{ background: colors.soft, borderColor: colors.fill }}
    >
      <Trophy className="size-3" style={{ color: colors.ink }} aria-hidden="true" />
    </span>
  );
}
