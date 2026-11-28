import { useTranslations } from "next-intl";

import { GiftVoucherView } from "@/src/3-widgets/gift-voucher-view";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

export function GiftVoucherPage({ code, psychologists }: { code: string | null; psychologists: Psychologist[] }) {
  const t = useTranslations("GiftVoucherPage");
  return (
    <PageContainer size="narrow" className="flex flex-col gap-6 py-8 sm:py-12">
      <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("text")} className="print:hidden" />
      <GiftVoucherView code={code} psychologists={psychologists} />
    </PageContainer>
  );
}
