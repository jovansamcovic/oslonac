import { useTranslations } from "next-intl";

import { getPsychologists, getTotalFreeSlots } from "@/src/5-entities/psychologist";
import { PageContainer } from "@/src/6-shared/ui";

export function CommunityStats() {
  const t = useTranslations("Stats");
  const psychologists = getPsychologists();
  const sessions = psychologists.reduce((sum, item) => sum + item.sessionsHeld, 0);

  const stats = [
    { value: psychologists.length, label: t("psychologists") },
    { value: getTotalFreeSlots(psychologists), label: t("slots") },
    { value: sessions, label: t("sessions") },
  ];

  return (
    <PageContainer size="wide">
      <dl className="grid grid-cols-3 gap-3 rounded-[32px] bg-[var(--teal)] p-6 text-[var(--cream)] sm:p-10">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1 text-center">
            <dt className="order-2 text-xs leading-snug text-[var(--cream)]/70 sm:text-sm">{stat.label}</dt>
            <dd className="order-1 font-display text-3xl sm:text-5xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </PageContainer>
  );
}
