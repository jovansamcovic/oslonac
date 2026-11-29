import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

import { VolunteerSignup } from "@/src/4-features/volunteer-signup";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

const PERKS = ["time", "supervision", "visibility", "community"] as const;

export function VolunteerPage() {
  const t = useTranslations("VolunteerPage");

  return (
    <PageContainer size="default" className="grid grid-cols-1 gap-10 py-10 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col gap-6">
        <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("text")} />
        <ul className="flex flex-col gap-3">
          {PERKS.map((perk) => (
            <li key={perk} className="flex gap-3 text-[15px] leading-relaxed text-[var(--teal)]/80">
              <Check className="mt-1 size-4 shrink-0 text-[var(--sage-deep)]" aria-hidden="true" />
              {t(`perks.${perk}`)}
            </li>
          ))}
        </ul>
      </div>
      <VolunteerSignup />
    </PageContainer>
  );
}
