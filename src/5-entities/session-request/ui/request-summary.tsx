import { useTranslations } from "next-intl";

import { TopicBadge } from "@/src/5-entities/topic";

import type { SessionRequestDraft } from "../model/types";

export function RequestSummary({ request }: { request: SessionRequestDraft }) {
  const t = useTranslations("RequestSummary");
  const tDay = useTranslations("DayParts");
  const tWeek = useTranslations("Weekdays");
  const tFormat = useTranslations("Psychologist.format");

  return (
    <dl className="grid grid-cols-1 gap-3 rounded-3xl border-2 border-[var(--night)] p-5 text-sm">
      <div className="flex flex-col gap-2">
        <dt className="text-xs uppercase tracking-[0.12em] text-[var(--night)]/70">{t("topics")}</dt>
        <dd className="flex flex-wrap gap-1.5">
          {request.topics.map((topic) => (
            <TopicBadge key={topic} topic={topic} />
          ))}
        </dd>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <dt className="text-xs uppercase tracking-[0.12em] text-[var(--night)]/70">{t("format")}</dt>
          <dd className="mt-1 text-[var(--teal)]">{request.format === "any" ? t("anyFormat") : tFormat(request.format)}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.12em] text-[var(--night)]/70">{t("when")}</dt>
          <dd className="mt-1 text-[var(--teal)]">
            {request.weekdays.map((day) => tWeek(day)).join(", ")} · {request.dayParts.map((part) => tDay(part)).join(", ")}
          </dd>
        </div>
      </div>
    </dl>
  );
}
