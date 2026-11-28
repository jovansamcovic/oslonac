"use client";

import { useState } from "react";
import { CalendarClock, MapPin, Video } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { BookPaidSession } from "@/src/4-features/book-paid-session";
import { getAvailableSlots } from "@/src/5-entities/booking";
import { getPsychologistContent, type Psychologist, PsychologistMini } from "@/src/5-entities/psychologist";
import { TOPIC_IDS, type TopicId } from "@/src/5-entities/topic";
import { Link } from "@/src/i18n/navigation";
import { formatRsd, useFormatDate } from "@/src/6-shared/lib";
import { ChoiceChips, InfoRow } from "@/src/6-shared/ui";

type Filter = TopicId | "all";

function NextSlot({ psychologist }: { psychologist: Psychologist }) {
  const formatDate = useFormatDate();
  const t = useTranslations("PaidCatalog");
  // Zavisi od „sada“ — server i klijent mogu da se razlikuju oko ponoći, otud suppressHydrationWarning
  const [first] = getAvailableSlots(psychologist, new Date(), 1);
  if (!first) return null;
  return (
    <InfoRow icon={<CalendarClock />}>
      {t("next")}{" "}
      <span suppressHydrationWarning className="font-medium capitalize text-[var(--teal)]">
        {formatDate(first.start, { weekday: "long", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
      </span>
    </InfoRow>
  );
}

/** Lista terapeuta za plaćenu seansu: cena, slobodan termin, „Zakaži“. */
export function PaidSessionCatalog({ psychologists }: { psychologists: Psychologist[] }) {
  const t = useTranslations("PaidCatalog");
  const tTopics = useTranslations("Topics");
  const tFormat = useTranslations("Psychologist.format");
  const locale = useLocale();
  const [filter, setFilter] = useState<Filter>("all");

  const usedTopics = TOPIC_IDS.filter((topic) => psychologists.some((item) => item.topics.includes(topic)));
  const visible = filter === "all" ? psychologists : psychologists.filter((item) => item.topics.includes(filter));

  return (
    <div className="flex flex-col gap-5">
      <ChoiceChips<Filter>
        ariaLabel={t("filter")}
        value={filter}
        onChange={setFilter}
        options={[{ value: "all", label: t("all") }, ...usedTopics.map((topic) => ({ value: topic, label: tTopics(topic) }))]}
      />
      <ul className="flex flex-col gap-3">
        {visible.map((psychologist) => {
          const content = getPsychologistContent(psychologist, locale);
          return (
            <li key={psychologist.slug} className="flex flex-col gap-3 rounded-[28px] border border-[var(--line)] bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <Link href={`/psiholozi/${psychologist.slug}`} className="min-w-0 flex-1 rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--clay)]">
                  <PsychologistMini psychologist={psychologist} />
                </Link>
                <div className="shrink-0 text-right">
                  <p className="text-lg font-semibold text-[var(--teal)]">{formatRsd(psychologist.pricePerSession, locale)}</p>
                  <p className="text-xs text-[var(--teal)]/60">{t("duration")}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[var(--teal)]/75">{content.summary}</p>
              <div className="flex flex-col gap-1.5">
                <InfoRow icon={psychologist.formats.includes("online") ? <Video /> : <MapPin />}>
                  {psychologist.formats.map((format) => tFormat(format)).join(" · ")}
                  {psychologist.location ? ` · ${psychologist.location}` : ""}
                </InfoRow>
                <NextSlot psychologist={psychologist} />
              </div>
              <div className="flex justify-end border-t border-[var(--line)] pt-3">
                <BookPaidSession psychologist={psychologist} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
