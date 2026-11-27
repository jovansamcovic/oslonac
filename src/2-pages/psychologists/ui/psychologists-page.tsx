import { useTranslations } from "next-intl";

import { PsychologistCatalog } from "@/src/3-widgets/psychologist-catalog";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

export function PsychologistsPage({ psychologists }: { psychologists: Psychologist[] }) {
  const t = useTranslations("PsychologistsPage");

  return (
    <PageContainer size="wide" className="flex flex-col gap-8 py-10 sm:py-16">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("text")} />
      <PsychologistCatalog psychologists={psychologists} />
    </PageContainer>
  );
}
