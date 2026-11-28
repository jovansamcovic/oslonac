import { ArrowUpRight, MapPin, Video } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { TopicBadge } from "@/src/5-entities/topic";
import { Link } from "@/src/i18n/navigation";
import { Avatar, InfoRow } from "@/src/6-shared/ui";

import { getPsychologistContent } from "../model/selectors";
import type { Psychologist } from "../model/types";
import { RankBadge } from "./rank-badge";
import { VerifiedBadge } from "./verified-badge";

type PsychologistCardProps = { psychologist: Psychologist };

export function PsychologistCard({ psychologist }: PsychologistCardProps) {
  const locale = useLocale();
  const t = useTranslations("Psychologist");
  const content = getPsychologistContent(psychologist, locale);

  return (
    <Link
      href={`/psiholozi/${psychologist.slug}`}
      className="group flex h-full flex-col gap-4 rounded-[28px] border border-[var(--line)] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-16px_rgba(31,58,61,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clay)]"
    >
      <div className="flex items-start gap-3">
        <Avatar name={psychologist.name} color={psychologist.color} />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 font-display text-lg leading-tight text-[var(--teal)]">
            {psychologist.name}
            {psychologist.verified && <VerifiedBadge />}
            <RankBadge freeSessions={psychologist.sessionsHeld} />
          </p>
          <p className="mt-0.5 text-sm text-[var(--teal)]/60">{content.title}</p>
        </div>
        <ArrowUpRight className="size-5 shrink-0 text-[var(--teal)]/30 transition group-hover:text-[var(--clay)]" aria-hidden="true" />
      </div>

      <p className="text-[15px] leading-relaxed text-[var(--teal)]/80">{content.summary}</p>

      <div className="flex flex-wrap gap-1.5">
        {psychologist.topics.slice(0, 3).map((topic) => (
          <TopicBadge key={topic} topic={topic} />
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-1.5 border-t border-[var(--line)] pt-4">
        <InfoRow icon={<Video />}>
          {psychologist.formats.map((format) => t(`format.${format}`)).join(" · ")}
        </InfoRow>
        {psychologist.location && <InfoRow icon={<MapPin />}>{psychologist.location}</InfoRow>}
        <p className="pt-1 text-xs font-medium text-[var(--sage-deep)]">
          {t("freeSlots", { count: psychologist.freeSlotsPerMonth })}
        </p>
      </div>
    </Link>
  );
}
