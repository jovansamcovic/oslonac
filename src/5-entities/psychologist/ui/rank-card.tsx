import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";

import { getRank, RANK_COLORS, RANK_LEVELS } from "../model/rank";
import { RankBadge } from "./rank-badge";

/** Na profilu psihologa: broj besplatnih seansi, rang i koliko fali do sledećeg. */
export function RankCard({ freeSessions }: { freeSessions: number }) {
  const t = useTranslations("Rank");
  const { current, next, progress, remaining } = getRank(freeSessions);

  return (
    <section className="flex flex-col gap-4 rounded-[28px] border border-[var(--line)] bg-white p-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-display text-5xl leading-none text-[var(--teal)]">{freeSessions}</p>
          <p className="mt-1.5 text-sm text-[var(--teal)]/70">{t("held", { count: freeSessions })}</p>
        </div>
        {current ? <RankBadge freeSessions={freeSessions} variant="pill" /> : <span className="text-xs text-[var(--teal)]/60">{t("none")}</span>}
      </div>

      {next && (
        <div className="flex flex-col gap-1.5">
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-label={t("toNext", { count: remaining, rank: t(`levels.${next.id}`) })}
            className="h-2 overflow-hidden rounded-full bg-[var(--sand)]"
          >
            <div className="h-full rounded-full bg-[var(--sage-deep)]" style={{ width: `${progress * 100}%` }} />
          </div>
          <p className="flex justify-between text-xs text-[var(--teal)]/65">
            <span>{t("toNext", { count: remaining, rank: t(`levels.${next.id}`) })}</span>
            <span>{freeSessions}/{next.min}</span>
          </p>
        </div>
      )}

      <ul className="grid grid-cols-4 gap-1.5">
        {RANK_LEVELS.map((level) => {
          const colors = RANK_COLORS[level.id];
          const isCurrent = current?.id === level.id;
          const reached = freeSessions >= level.min;
          return (
            <li
              key={level.id}
              aria-current={isCurrent ? "true" : undefined}
              className={cn("rounded-xl px-1 py-2 text-center text-xs font-bold", isCurrent && "outline-2 outline-offset-0", !reached && "opacity-60")}
              style={{ background: colors.soft, color: colors.ink, outlineColor: colors.fill }}
            >
              {t(`levels.${level.id}`)}
              <span className="block font-medium">{level.min}+</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
