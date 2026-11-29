import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";

import { getRank, RANK_LEVELS } from "../model/rank";
import { RankBadge } from "./rank-badge";

/** Stepenice ranga — lukovi koji rastu (10 / 25 / 50 / 100 besplatnih seansi). */
const STEP_HEIGHTS = ["h-9", "h-13", "h-17", "h-21"];

export function RankCard({ freeSessions }: { freeSessions: number }) {
  const t = useTranslations("Rank");
  const { current, next, progress, remaining } = getRank(freeSessions);

  return (
    <section aria-label={t("title")} className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <p className="font-display text-7xl leading-[0.8] text-[var(--night)]">{freeSessions}</p>
        <div className="flex min-w-0 flex-col items-start gap-2">
          <p className="text-[15px] leading-snug text-[var(--night)]">
            <b>{t("held", { count: freeSessions })}</b>
            <br />
            {t("viaOslonac")}
          </p>
          {current ? <RankBadge freeSessions={freeSessions} variant="pill" /> : <span className="text-xs text-[var(--night)]/70">{t("none")}</span>}
        </div>
      </div>

      <ol className="grid grid-cols-4 items-end gap-2">
        {RANK_LEVELS.map((level, index) => {
          const reached = freeSessions >= level.min;
          const isNext = next?.id === level.id;
          return (
            <li key={level.id} aria-current={current?.id === level.id ? "true" : undefined} className="flex min-w-0 flex-col items-center gap-1.5">
              <span
                aria-hidden="true"
                className={cn(
                  "shape-arch relative block w-full overflow-hidden",
                  STEP_HEIGHTS[index],
                  reached ? "bg-[var(--night)]" : "border-2 border-dashed border-[var(--night)]/50",
                )}
              >
                {isNext && <span className="absolute inset-x-0 bottom-0 bg-[var(--ember)]" style={{ height: `${progress * 100}%` }} />}
              </span>
              <span className={cn("text-center text-xs text-[var(--night)]", current?.id === level.id ? "font-bold" : "font-medium")}>
                {t(`levels.${level.id}`)} {level.min}
              </span>
            </li>
          );
        })}
      </ol>

      {next && (
        <p
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="text-sm text-[var(--night)]"
        >
          {t("toNext", { count: remaining, rank: t(`levels.${next.id}`) })}
        </p>
      )}
    </section>
  );
}
