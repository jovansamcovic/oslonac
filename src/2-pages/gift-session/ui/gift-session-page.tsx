import { useTranslations } from "next-intl";

import { GiftSessionForm } from "@/src/4-features/gift-session-form";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

type GiftSessionPageProps = { psychologists: Psychologist[]; initialSlug?: string };

export function GiftSessionPage({ psychologists, initialSlug }: GiftSessionPageProps) {
  const t = useTranslations("GiftSessionPage");
  return (
    <PageContainer size="narrow" className="flex flex-col gap-6 py-8 sm:py-12">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("text")} />
      <GiftSessionForm psychologists={psychologists} initialSlug={initialSlug} />
    </PageContainer>
  );
}
