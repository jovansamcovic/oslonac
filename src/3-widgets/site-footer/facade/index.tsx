import { useTranslations } from "next-intl";

import { CrisisLines } from "@/src/4-features/crisis-help";
import { Link } from "@/src/i18n/navigation";
import { CITY, SITE_NAME } from "@/src/6-shared/config";
import { LogoMark, PageContainer } from "@/src/6-shared/ui";

export function SiteFooter() {
  const t = useTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t-2 border-[var(--night)] bg-[var(--sand)] pb-28 pt-14 md:pb-14 print:hidden">
      <PageContainer size="wide" className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-display text-2xl lowercase tracking-[-0.045em] text-[var(--night)]">{SITE_NAME}</span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--teal)]/70">{t("about", { city: CITY })}</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--teal)]/75">
            <Link href="/psiholozi" className="hover:text-[var(--teal)]">{t("links.psychologists")}</Link>
            <Link href="/grupe" className="hover:text-[var(--teal)]">{t("links.groups")}</Link>
            <Link href="/volontiraj" className="hover:text-[var(--teal)]">{t("links.volunteer")}</Link>
          </nav>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-deep)]">{t("crisisTitle")}</p>
          <CrisisLines />
        </div>
      </PageContainer>
      <PageContainer size="wide" className="mt-10 flex flex-col gap-2 border-t border-[var(--line)] pt-6 text-xs leading-relaxed text-[var(--teal)]/55 sm:flex-row sm:justify-between">
        <p className="max-w-2xl">{t("disclaimer")}</p>
        <p className="shrink-0">{t("demo")} · {t("copyright", { year })}</p>
      </PageContainer>
    </footer>
  );
}
