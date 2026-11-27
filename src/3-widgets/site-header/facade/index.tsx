import { useTranslations } from "next-intl";

import { CrisisHelp } from "@/src/4-features/crisis-help";
import { LanguageSwitcher } from "@/src/4-features/language-switcher";
import { Link } from "@/src/i18n/navigation";
import { SITE_NAME } from "@/src/6-shared/config";
import { LogoMark } from "@/src/6-shared/ui";

const NAV = [
  { href: "/psiholozi", key: "psychologists" },
  { href: "/grupe", key: "groups" },
  { href: "/volontiraj", key: "volunteer" },
] as const;

export function SiteHeader() {
  const t = useTranslations("Header");

  return (
    <>
      <div className="flex h-7 items-center justify-center gap-2 bg-[var(--teal)] px-4 text-[10px] uppercase tracking-[0.14em] text-[var(--cream)]/85">
        <span>{t("demoConcept")}</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-[var(--clay)]" />
        <span>{t("mockData")}</span>
      </div>
      <header className="sticky top-0 z-50 border-b border-[var(--line)]/60 bg-[var(--cream)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label={t("home")}>
            <LogoMark />
            <span className="font-display text-xl text-[var(--teal)]">{SITE_NAME}</span>
          </Link>

          <nav aria-label={t("navLabel")} className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-[var(--teal)]/75 transition-colors hover:bg-[var(--sand)] hover:text-[var(--teal)]"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <Link
              href="/zatrazi-seansu"
              className="ml-2 rounded-full bg-[var(--teal)] px-4 py-2 text-sm font-medium text-[var(--cream)] transition-colors hover:bg-[var(--teal-deep)]"
            >
              {t("nav.request")}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <CrisisHelp />
            <LanguageSwitcher />
          </div>
        </div>
      </header>
    </>
  );
}
