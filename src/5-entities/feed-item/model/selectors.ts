import type { Locale } from "@/src/5-entities/topic";

import { FILTER_KINDS, type FeedFilter, type FeedItem, type Localized } from "./types";

export const filterFeed = (items: FeedItem[], filter: FeedFilter) =>
  filter === "all" ? items : items.filter((item) => FILTER_KINDS[filter].includes(item.kind));

export const pickLocale = (value: Localized, locale: string) => value[(locale in value ? locale : "sr") as Locale];

export const hasSchedule = (item: FeedItem): item is Extract<FeedItem, { startsAt: string }> => "startsAt" in item;
