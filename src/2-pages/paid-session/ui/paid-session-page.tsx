import { useTranslations } from "next-intl";

import { PaidSessionCatalog } from "@/src/3-widgets/paid-session-catalog";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

export function PaidSessionPage({ psychologists }: { psychologists: Psychologist[] }) {
  const t = useTranslations("PaidSessionPage");
  return (
    <PageContainer size="narrow" className="flex flex-col gap-6 py-8 sm:py-12">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("text")} />
      <PaidSessionCatalog psychologists={psychologists} />
    </PageContainer>
  );
}
