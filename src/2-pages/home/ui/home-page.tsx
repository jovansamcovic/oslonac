import { useTranslations } from "next-intl";

import { HomeFeed } from "@/src/3-widgets/home-feed";
import type { FeedItem } from "@/src/5-entities/feed-item";
import type { Psychologist } from "@/src/5-entities/psychologist";

type HomePageProps = { feed: FeedItem[]; psychologists: Psychologist[] };

/** Početna = feed objava terapeuta, događaja, grupa i vežbi. */
export function HomePage({ feed, psychologists }: HomePageProps) {
  const t = useTranslations("HomePage");

  return (
    <div className="mx-auto w-full max-w-[640px] pb-6 sm:px-8">
      <h1 className="px-5 pt-6 font-display text-[clamp(2rem,10vw,2.75rem)] leading-[0.95] text-[var(--night)] sm:px-0">{t("heading")}</h1>
      <HomeFeed items={feed} psychologists={psychologists} />
    </div>
  );
}
