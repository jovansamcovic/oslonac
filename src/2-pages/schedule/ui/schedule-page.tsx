import { useTranslations } from "next-intl";

import { ScheduleOptions } from "@/src/3-widgets/schedule-options";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

export function SchedulePage() {
  const t = useTranslations("SchedulePage");
  return (
    <PageContainer size="narrow" className="flex flex-col gap-6 py-8 sm:py-12">
      <SectionHeading as="h1" title={t("title")} description={t("text")} />
      <ScheduleOptions />
    </PageContainer>
  );
}
