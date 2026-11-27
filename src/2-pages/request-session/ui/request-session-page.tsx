import { useTranslations } from "next-intl";

import { SessionRequestFlow } from "@/src/3-widgets/session-request-flow";
import type { TopicId } from "@/src/5-entities/topic";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

export function RequestSessionPage({ initialTopics }: { initialTopics: TopicId[] }) {
  const t = useTranslations("RequestSessionPage");

  return (
    <PageContainer size="narrow" className="flex flex-col gap-8 py-10 sm:py-14">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("text")} />
      <SessionRequestFlow initialTopics={initialTopics} />
    </PageContainer>
  );
}
