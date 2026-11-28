import { CalendarPlus } from "lucide-react";
import { useTranslations } from "next-intl";

import { CrisisHelp } from "@/src/4-features/crisis-help";
import { LanguageSwitcher } from "@/src/4-features/language-switcher";
import { getMockNotifications } from "@/src/5-entities/notification";
import { getActiveSponsor, SponsorStrip } from "@/src/5-entities/sponsor";
import { Link } from "@/src/i18n/navigation";
import { SITE_NAME } from "@/src/6-shared/config";
import { cn } from "@/src/6-shared/lib";
import { buttonBase, LogoMark } from "@/src/6-shared/ui";

import { NotificationBell } from "../ui/notification-bell";

const NAV = [
  { href: "/psiholozi", key: "psychologists" },
  { href: "/grupe", key: "groups" },
  { href: "/volontiraj", key: "volunteer" },
] as const;

/**
 * Gore: traka sponzora koja se ne skroluje + header sa brzim „Zakaži“.
 * Ceo blok je sticky, pa sponzor i dugme ostaju vidljivi dok se feed skroluje.
 */
export function SiteHeader() {
  const t = useTranslations("Header");
  const latest = getMockNotifications().reduce((max, item) => (item.createdAt > max ? item.createdAt : max), "");

  return (
    <div className="sticky top-0 z-50">
      <SponsorStrip sponsor={getActiveSponsor()} />
      <header className="border-b border-[var(--line)]/60 bg-[var(--cream)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-2 px-3 sm:h-16 sm:px-8">
          <Link href="/" className="flex items-center gap-2 pl-1" aria-label={t("home")}>
            <LogoMark />
            <span className="font-display text-xl text-[var(--teal)]">{SITE_NAME}</span>
          </Link>

          <nav aria-label={t("navLabel")} className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-[var(--teal)]/75 transition-colors hover:bg-[var(--sand)] hover:text-[var(--teal)]"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <CrisisHelp variant="icon" />
            <div className="hidden md:block"><LanguageSwitcher /></div>
            <NotificationBell latest={latest} />
            <Link
              href="/zakazi"
              className={cn(buttonBase, "h-10 bg-[var(--teal)] px-4 text-sm text-[var(--cream)] hover:bg-[var(--teal-deep)]")}
            >
              <CalendarPlus className="size-4" aria-hidden="true" />
              {t("schedule")}
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
