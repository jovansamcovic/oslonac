import { CalendarPlus } from "lucide-react";
import { useTranslations } from "next-intl";

import { CrisisHelp } from "@/src/4-features/crisis-help";
import { LanguageSwitcher } from "@/src/4-features/language-switcher";
import { getMockNotifications } from "@/src/5-entities/notification";
import { getActiveSponsor, SponsorStrip } from "@/src/5-entities/sponsor";
import { Link } from "@/src/i18n/navigation";
import { SITE_NAME } from "@/src/6-shared/config";
import { cn } from "@/src/6-shared/lib";
import { buttonBase, buttonVariants, LogoMark } from "@/src/6-shared/ui";

import { NotificationBell } from "../ui/notification-bell";

const NAV = [
  { href: "/psiholozi", key: "psychologists" },
  { href: "/grupe", key: "groups" },
  { href: "/volontiraj", key: "volunteer" },
] as const;

/**
 * Gore: traka sponzora koja se ne skroluje + header sa brzim „Zakaži“.
 * Ceo blok je sticky (visina 40 + 56/64 px — HomeFeed računa na to za sticky filter).
 */
export function SiteHeader() {
  const t = useTranslations("Header");
  const latest = getMockNotifications().reduce((max, item) => (item.createdAt > max ? item.createdAt : max), "");

  return (
    <div className="sticky top-0 z-50 print:hidden">
      <SponsorStrip sponsor={getActiveSponsor()} />
      <header className="border-b-2 border-[var(--night)] bg-[var(--cream)]">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-2 px-3 sm:h-16 sm:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-2 rounded-full pl-1 focus-visible:outline-2 focus-visible:outline-[var(--ember)]" aria-label={t("home")}>
            <LogoMark />
            <span className="hidden font-display text-[26px] leading-none lowercase tracking-[-0.045em] text-[var(--night)] min-[370px]:inline">{SITE_NAME}</span>
          </Link>

          <nav aria-label={t("navLabel")} className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--night)] transition-colors hover:bg-[var(--night)]/8"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <CrisisHelp variant="icon" />
            <div className="hidden md:block"><LanguageSwitcher /></div>
            <NotificationBell latest={latest} />
            <Link href="/zakazi" className={cn(buttonBase, buttonVariants.primary, "h-11 px-4 text-[15px]")}>
              <CalendarPlus className="size-4" aria-hidden="true" />
              {t("schedule")}
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
