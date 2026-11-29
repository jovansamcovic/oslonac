import type { ReactNode } from "react";
import { CalendarDays, MapPin, Pin, Users, Video } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { type Psychologist, PsychologistByline } from "@/src/5-entities/psychologist";
import { cn, formatRsd, useFormatDate } from "@/src/6-shared/lib";
import { ExpandableText, InfoRow } from "@/src/6-shared/ui";

import { pickLocale } from "../model/selectors";
import type { FeedItem, FeedKind } from "../model/types";
import { FeedCover } from "./feed-cover";

/** Vrsta objave kao pečat (zakošena nalepnica). */
const KIND_STAMP: Record<FeedKind, string> = {
  post: "bg-[var(--sand-deep)]",
  event: "bg-[var(--lilac)]",
  group: "bg-[var(--lime)]",
  exercise: "bg-[var(--lime)]",
  reminder: "bg-[var(--lilac)]",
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
    <article className="flex flex-col gap-3.5 px-4 py-5 sm:px-0">
      <header className="flex items-center gap-3">
        <PsychologistByline psychologist={author} />
        <span className={cn("stamp shrink-0", KIND_STAMP[item.kind])}>{t(`kinds.${item.kind}`)}</span>
      </header>

      {"cover" in item && <FeedCover cover={item.cover} />}

      {(item.kind === "exercise" || item.kind === "reminder") && (
        <div
          className={cn(
            "shape-bowl flex flex-col gap-3 border-2 border-dashed border-[var(--night)] px-5 pb-10 pt-5 text-[var(--night)]",
            item.kind === "exercise" ? "bg-[var(--sage-soft)]" : "bg-[var(--sky)]",
          )}
        >
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em]">
            <Pin className="size-4" aria-hidden="true" />
            {t(item.kind === "exercise" ? "exerciseKicker" : "reminderKicker")}
          </p>
          <p className="font-display text-[26px] leading-[1.05]">{pickLocale(item.title, locale)}</p>
          {item.kind === "exercise" && (
            <ol className="flex flex-col gap-2.5">
              {item.steps[locale === "en" ? "en" : "sr"].map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-[15px] leading-snug">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--night)] text-xs font-bold text-[var(--lime)]">{index + 1}</span>
                  <span className="min-w-0">{step}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {(item.kind === "event" || item.kind === "group") && (
        <div className="flex flex-col gap-1.5">
          <InfoRow icon={<CalendarDays />}>
            <span className="font-semibold capitalize text-[var(--night)]">
              {formatDate(item.startsAt, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
            </span>
          </InfoRow>
          <InfoRow icon={item.format === "online" ? <Video /> : <MapPin />}>
            {pickLocale(item.place, locale)} ·{" "}
            <span className="font-bold text-[var(--night)]">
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

      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}

      <ExpandableText
        className="text-[15px] leading-relaxed text-[var(--night)]"
        lead={author.name}
        short={pickLocale(item.captionShort, locale)}
        full={pickLocale(item.caption, locale)}
        moreLabel={t("more")}
      />
    </article>
  );
}
