import { useTranslations } from "next-intl";

import { GiftPaymentPanel } from "@/src/3-widgets/gift-payment-panel";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

export function GiftPaymentPage({ code, psychologists }: { code: string | null; psychologists: Psychologist[] }) {
  const t = useTranslations("GiftPaymentPage");
  return (
    <PageContainer size="narrow" className="flex flex-col gap-6 py-8 sm:py-12">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} />
      <GiftPaymentPanel code={code} psychologists={psychologists} />
    </PageContainer>
  );
}
