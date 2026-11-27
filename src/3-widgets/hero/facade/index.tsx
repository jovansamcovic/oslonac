import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { CITY } from "@/src/6-shared/config";
import { buttonBase, buttonSizes, buttonVariants, PageContainer } from "@/src/6-shared/ui";
import { cn } from "@/src/6-shared/lib";

import { HeroIllustration } from "../ui/hero-illustration";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-16">
      <PageContainer size="wide" className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6 animate-rise">
          <span className="w-fit rounded-full bg-[var(--sage-soft)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sage-deep)]">
            {t("eyebrow", { city: CITY })}
          </span>
          <h1 className="font-display text-balance text-[44px] leading-[1.02] text-[var(--teal)] sm:text-6xl">
            {t.rich("title", { em: (chunks) => <em className="text-[var(--clay)] not-italic">{chunks}</em> })}
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-[var(--teal)]/75">{t("lead")}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/zatrazi-seansu" className={cn(buttonBase, buttonVariants.primary, buttonSizes.lg)}>
              {t("primary")}
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link href="/grupe" className={cn(buttonBase, buttonVariants.secondary, buttonSizes.lg)}>
              {t("secondary")}
            </Link>
          </div>
          <p className="text-sm text-[var(--teal)]/55">{t("note")}</p>
        </div>
        <div className="flex justify-center animate-rise [animation-delay:120ms]">
          <HeroIllustration />
        </div>
      </PageContainer>
    </section>
  );
}
