import type { ReactNode } from "react";
import { CalendarDays, MapPin, Pin, Users, Video } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { type Psychologist, PsychologistByline } from "@/src/5-entities/psychologist";
import { cn, formatRsd, useFormatDate } from "@/src/6-shared/lib";
import { ExpandableText, InfoRow } from "@/src/6-shared/ui";

import { pickLocale } from "../model/selectors";
import type { FeedItem, FeedKind } from "../model/types";
import { FeedCover } from "./feed-cover";

const KIND_BADGE: Record<FeedKind, string> = {
  post: "bg-[var(--sand)] text-[var(--teal)]",
  event: "bg-[#E6ECF7] text-[#24467F]",
  group: "bg-[var(--sage-soft)] text-[#33573F]",
  exercise: "bg-[#FFF1DE] text-[#7A3F06]",
  reminder: "bg-[#ECE8F3] text-[#2B2760]",
};

type FeedCardProps = {
  item: FeedItem;
  author: Psychologist;
  /** Akcije iz features sloja (prijava, „urađeno“…) */
  actions?: ReactNode;
};

export function FeedCard({ item, author, actions }: FeedCardProps) {
  const locale = useLocale();
  const t = useTranslations("Feed");
  const formatDate = useFormatDate();

  return (
    <article className="flex flex-col gap-3 overflow-hidden border-b border-[var(--line)] bg-white pb-5 pt-4 sm:rounded-[28px] sm:border">
      <header className="flex items-center gap-3 px-4">
        <PsychologistByline psychologist={author} />
        <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em]", KIND_BADGE[item.kind])}>
          {t(`kinds.${item.kind}`)}
        </span>
      </header>

      {"cover" in item && <FeedCover cover={item.cover} />}

      {(item.kind === "exercise" || item.kind === "reminder") && (
        <div
          className={cn(
            "mx-4 flex flex-col gap-3 rounded-3xl border-[1.5px] border-dashed p-5",
            item.kind === "exercise" ? "border-[#E2B57A] bg-[#FFF7EC] text-[#3D2A10]" : "border-[#B7B0D6] bg-[#F3F1F8] text-[#2B2760]",
          )}
        >
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em]">
            <Pin className="size-4" aria-hidden="true" />
            {t(item.kind === "exercise" ? "exerciseKicker" : "reminderKicker")}
          </p>
          <p className="font-display text-2xl leading-tight">{pickLocale(item.title, locale)}</p>
          {item.kind === "exercise" && (
            <ol className="flex flex-col gap-2.5">
              {item.steps[locale === "en" ? "en" : "sr"].map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-[15px] leading-snug">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-xs font-bold">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {(item.kind === "event" || item.kind === "group") && (
        <div className="flex flex-col gap-1.5 px-4">
          <InfoRow icon={<CalendarDays />}>
            <span className="font-medium capitalize text-[var(--teal)]">
              {formatDate(item.startsAt, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
            </span>
          </InfoRow>
          <InfoRow icon={item.format === "online" ? <Video /> : <MapPin />}>
            {pickLocale(item.place, locale)} ·{" "}
            <span className={cn("font-semibold", item.price === null ? "text-[var(--sage-deep)]" : "text-[var(--clay-deep)]")}>
              {item.price === null ? t("free") : t("pricePer", { price: formatRsd(item.price, locale) })}
            </span>
          </InfoRow>
          {item.kind === "group" && (
            <InfoRow icon={<Users />}>
              {t("spots", { left: item.spotsLeft, total: item.spotsTotal })} · {t("meetings", { count: item.meetings })}
            </InfoRow>
          )}
        </div>
      )}

      {actions && <div className="flex flex-wrap gap-2 px-4">{actions}</div>}

      <ExpandableText
        className="px-4 text-[15px] leading-relaxed text-[var(--teal)]"
        lead={author.name}
        short={pickLocale(item.captionShort, locale)}
        full={pickLocale(item.caption, locale)}
        moreLabel={t("more")}
      />
    </article>
  );
}
