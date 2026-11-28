import { useLocale } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { Avatar } from "@/src/6-shared/ui";

import { getPsychologistContent } from "../model/selectors";
import type { Psychologist } from "../model/types";
import { RankBadge } from "./rank-badge";
import { VerifiedBadge } from "./verified-badge";

/** Zaglavlje objave: avatar, ime + verifikacija + rang, titula. Vodi na profil. */
export function PsychologistByline({ psychologist, subtitle }: { psychologist: Psychologist; subtitle?: string }) {
  const locale = useLocale();
  const content = getPsychologistContent(psychologist, locale);

  return (
    <Link href={`/psiholozi/${psychologist.slug}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl focus-visible:outline-2 focus-visible:outline-[var(--clay)]">
      <Avatar name={psychologist.name} color={psychologist.color} size="sm" />
      <span className="min-w-0">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold text-[var(--teal)]">{psychologist.name}</span>
          {psychologist.verified && <VerifiedBadge />}
          <RankBadge freeSessions={psychologist.sessionsHeld} />
        </span>
        <span className="block truncate text-xs text-[var(--teal)]/60">{subtitle ?? content.title}</span>
      </span>
    </Link>
  );
}
