import { CalendarClock, Languages, MapPin, Sparkles, Users, Video } from "lucide-react";
import { useTranslations } from "next-intl";

import type { Psychologist } from "@/src/5-entities/psychologist";
import { InfoRow } from "@/src/6-shared/ui";

export function ProfileFacts({ psychologist }: { psychologist: Psychologist }) {
  const t = useTranslations("PsychologistPage.facts");
  const tFormat = useTranslations("Psychologist.format");

  return (
    <div className="grid grid-cols-1 gap-3 rounded-[28px] border-2 border-[var(--night)] p-5 sm:grid-cols-2">
      <InfoRow icon={<Video />}>{psychologist.formats.map((format) => tFormat(format)).join(" · ")}</InfoRow>
      {psychologist.location && <InfoRow icon={<MapPin />}>{psychologist.location}</InfoRow>}
      <InfoRow icon={<Sparkles />}>{psychologist.approaches.join(", ")}</InfoRow>
      <InfoRow icon={<Languages />}>{psychologist.languages.join(", ")}</InfoRow>
      <InfoRow icon={<CalendarClock />}>{t("since", { year: psychologist.practicingSince })}</InfoRow>
      <InfoRow icon={<Users />}>{psychologist.leadsGroups ? t("groupsYes") : t("groupsNo")}</InfoRow>
    </div>
  );
}
