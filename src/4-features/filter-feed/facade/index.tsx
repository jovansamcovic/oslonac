"use client";

import { useTranslations } from "next-intl";

import { FEED_FILTERS, type FeedFilter } from "@/src/5-entities/feed-item";
import { ChoiceChips } from "@/src/6-shared/ui";

type FeedFilterBarProps = { value: FeedFilter; onChange: (value: FeedFilter) => void };

/** Filter na vrhu početne: Sve / Objave / Događaji / Grupe / Vežbe. */
export function FeedFilterBar({ value, onChange }: FeedFilterBarProps) {
  const t = useTranslations("Feed.filters");
  return (
    <ChoiceChips
      ariaLabel={t("label")}
      value={value}
      onChange={onChange}
      options={FEED_FILTERS.map((filter) => ({ value: filter, label: t(filter) }))}
    />
  );
}
