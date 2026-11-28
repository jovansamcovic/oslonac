import { BadgeCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";

type VerifiedBadgeProps = { withLabel?: boolean; className?: string };

/** Plava oznaka — psiholog je priložio dokaz o diplomi i licenci. */
export function VerifiedBadge({ withLabel, className }: VerifiedBadgeProps) {
  const t = useTranslations("Psychologist");

  return (
    <span className={cn("inline-flex items-center gap-1 text-xs font-semibold text-[#2563A8]", className)}>
      <BadgeCheck className="size-4 shrink-0 fill-[#2563A8] text-white" aria-hidden={withLabel ? "true" : undefined} aria-label={withLabel ? undefined : t("verified")} role={withLabel ? undefined : "img"} />
      {withLabel && t("verifiedLong")}
    </span>
  );
}
