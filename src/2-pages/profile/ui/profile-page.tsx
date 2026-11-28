import { useTranslations } from "next-intl";

import { UserProfile } from "@/src/3-widgets/user-profile";
import type { FeedItem } from "@/src/5-entities/feed-item";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { PageContainer } from "@/src/6-shared/ui";

export function ProfilePage({ psychologists, feed }: { psychologists: Psychologist[]; feed: FeedItem[] }) {
  const t = useTranslations("ProfilePage");
  return (
    <PageContainer size="narrow" className="py-8 sm:py-12">
      <h1 className="sr-only">{t("title")}</h1>
      <UserProfile psychologists={psychologists} feed={feed} />
    </PageContainer>
  );
}
