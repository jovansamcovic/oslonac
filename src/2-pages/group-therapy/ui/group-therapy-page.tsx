import { useTranslations } from "next-intl";

import { GroupTherapyBoard } from "@/src/3-widgets/group-therapy-board";
import { GROUP_SIZE_THRESHOLD, type GroupTopic } from "@/src/5-entities/group-topic";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

type GroupTherapyPageProps = { isMobile: boolean; topics: GroupTopic[] };

export function GroupTherapyPage({ isMobile, topics }: GroupTherapyPageProps) {
  const t = useTranslations("GroupTherapyPage");

  return (
    <PageContainer size="wide" className="flex flex-col gap-8 py-10 sm:py-16">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("text", { count: GROUP_SIZE_THRESHOLD })} />
      <GroupTherapyBoard isMobile={isMobile} initialTopics={topics} />
    </PageContainer>
  );
}
