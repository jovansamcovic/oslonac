import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { getPsychologistBySlug, PsychologistMini } from "@/src/5-entities/psychologist";
import { TopicBadge } from "@/src/5-entities/topic";
import { InfoRow } from "@/src/6-shared/ui";
import { useFormatDate } from "@/src/6-shared/lib";

import { getGroupTopicText } from "../model/progress";
import type { GroupTopic } from "../model/types";
import { GroupProgress } from "./group-progress";
import { GroupStatusBadge } from "./group-status-badge";

type GroupTopicCardProps = {
  topic: GroupTopic;
  /** Slot za akciju (npr. feature „Zanima me“) */
  action?: ReactNode;
};

export function GroupTopicCard({ topic, action }: GroupTopicCardProps) {
  const locale = useLocale();
  const formatDate = useFormatDate();
  const t = useTranslations("GroupTopic");
  const text = getGroupTopicText(topic, locale);
  const facilitator = topic.facilitatorSlug ? getPsychologistBySlug(topic.facilitatorSlug) : undefined;

  return (
    <article className="flex flex-col gap-4 rounded-[28px] border border-[var(--line)] bg-white p-5">
      <div className="flex flex-wrap items-center gap-2">
        <GroupStatusBadge status={topic.status} />
        <TopicBadge topic={topic.category} />
      </div>
      <div>
        <h3 className="font-display text-xl leading-tight text-[var(--teal)]">{text.title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--teal)]/75">{text.description}</p>
      </div>

      <GroupProgress topic={topic} />

      {facilitator && (
        <div className="flex flex-col gap-2 rounded-2xl bg-[var(--sand)]/50 p-3">
          <span className="text-xs uppercase tracking-[0.12em] text-[var(--teal)]/55">{t("facilitator")}</span>
          <PsychologistMini psychologist={facilitator} />
        </div>
      )}

      {topic.firstMeeting && (
        <InfoRow icon={<CalendarDays />}>
          {t("firstMeeting", {
            date: formatDate(topic.firstMeeting, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }),
          })}
        </InfoRow>
      )}

      {action && <div className="mt-auto pt-1">{action}</div>}
    </article>
  );
}
