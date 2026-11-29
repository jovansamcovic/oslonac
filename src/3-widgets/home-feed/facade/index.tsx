"use client";

import { useState } from "react";
import { Inbox } from "lucide-react";
import { useTranslations } from "next-intl";

import { FeedFilterBar } from "@/src/4-features/filter-feed";
import { MarkExerciseDone } from "@/src/4-features/mark-exercise-done";
import { RegisterInterest } from "@/src/4-features/register-interest";
import { FeedCard, type FeedFilter, type FeedItem, filterFeed } from "@/src/5-entities/feed-item";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { EmptyState } from "@/src/6-shared/ui";

type HomeFeedProps = { items: FeedItem[]; psychologists: Psychologist[] };

function FeedActions({ item }: { item: FeedItem }) {
  if (item.kind === "event") return <RegisterInterest itemId={item.id} kind="event" />;
  if (item.kind === "group") return <RegisterInterest itemId={item.id} kind="group" full={item.spotsLeft === 0} />;
  if (item.kind === "exercise" || item.kind === "reminder") return <MarkExerciseDone itemId={item.id} />;
  return null;
}

/** Feed na početnoj: objave terapeuta, događaji, pozivi na grupe, vežbe i podsetnici. */
export function HomeFeed({ items, psychologists }: HomeFeedProps) {
  const t = useTranslations("Feed");
  const [filter, setFilter] = useState<FeedFilter>("all");
  const bySlug = new Map(psychologists.map((item) => [item.slug, item]));
  const visible = filterFeed(items, filter);

  return (
    <div className="flex flex-col">
      <div className="sticky top-[96px] z-30 bg-[var(--cream)] px-5 py-3 sm:top-[104px] sm:px-0">
        <FeedFilterBar value={filter} onChange={setFilter} />
      </div>

      {visible.length === 0 ? (
        <div className="px-5 py-8 sm:px-0"><EmptyState icon={<Inbox />} title={t("empty")} /></div>
      ) : (
        <ul className="flex flex-col divide-y-2 divide-[var(--night)]/10">
          {visible.map((item) => {
            const author = bySlug.get(item.authorSlug);
            if (!author) return null;
            const actions = <FeedActions item={item} />;
            return (
              <li key={item.id}>
                <FeedCard item={item} author={author} actions={item.kind === "post" ? undefined : actions} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
