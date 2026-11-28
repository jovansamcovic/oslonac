import { useLocale } from "next-intl";

import { Avatar } from "@/src/6-shared/ui";

import { getPsychologistContent } from "../model/selectors";
import type { Psychologist } from "../model/types";
import { RankBadge } from "./rank-badge";
import { VerifiedBadge } from "./verified-badge";

/** Kompaktan prikaz: avatar + ime + titula (za ponude i potvrde). */
export function PsychologistMini({ psychologist }: { psychologist: Psychologist }) {
  const locale = useLocale();
  const content = getPsychologistContent(psychologist, locale);

  return (
    <div className="flex items-center gap-3">
      <Avatar name={psychologist.name} color={psychologist.color} size="sm" />
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-1.5 font-medium text-[var(--teal)]">
          <span>{psychologist.name}</span>
          {psychologist.verified && <VerifiedBadge />}
          <RankBadge freeSessions={psychologist.sessionsHeld} />
        </p>
        <p className="truncate text-xs text-[var(--teal)]/60">{content.title}</p>
      </div>
    </div>
  );
}
