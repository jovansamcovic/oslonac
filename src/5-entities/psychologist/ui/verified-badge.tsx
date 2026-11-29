import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";

type VerifiedBadgeProps = { withLabel?: boolean; className?: string };

/** Oznaka verifikacije: Noć krug sa lipa kvačicom — psiholog je priložio dokaz o diplomi i licenci. */
export function VerifiedBadge({ withLabel, className }: VerifiedBadgeProps) {
  const t = useTranslations("Psychologist");

  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--night)]", className)}>
      <svg
        viewBox="0 0 24 24"
        className="size-4 shrink-0"
        role={withLabel ? undefined : "img"}
        aria-label={withLabel ? undefined : t("verified")}
        aria-hidden={withLabel ? true : undefined}
      >
        <circle cx="12" cy="12" r="11" fill="var(--night)" />
        <path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="var(--lime)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {withLabel && t("verifiedLong")}
    </span>
  );
}
