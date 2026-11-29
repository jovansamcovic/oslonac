"use client";

import { CalendarPlus, Home, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";
import { LogoMark } from "@/src/6-shared/ui";

/** Početna · Zakaži · Profil */
const ITEMS = [
  { href: "/", key: "home", icon: Home, match: ["/"] },
  { href: "/zakazi", key: "schedule", icon: CalendarPlus, match: ["/zakazi", "/zatrazi-seansu", "/placena-seansa", "/pokloni-seansu"] },
  { href: "/profil", key: "profile", icon: UserRound, match: ["/profil"] },
] as const;

/** Mobilni donji meni (samo ispod md). Aktivna stavka nosi znak Oslonca — logo je na svakom ekranu. */
export function BottomNavigation() {
  const t = useTranslations("BottomMenu");
  const pathname = usePathname();

  const isActive = (match: readonly string[]) =>
    match.some((path) => (path === "/" ? pathname === "/" : pathname.startsWith(path)));

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--night)] bg-[var(--cream)] px-3 pb-[calc(6px+env(safe-area-inset-bottom))] pt-1.5 md:hidden print:hidden"
    >
      <ul className="mx-auto grid max-w-[480px] grid-cols-3 gap-1">
        {ITEMS.map(({ href, key, icon: Icon, match }) => {
          const active = isActive(match);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-xs text-[var(--night)] transition-colors",
                  active ? "font-extrabold" : "font-medium hover:bg-[var(--night)]/6",
                )}
              >
                {active ? <LogoMark className="h-6 w-[27px]" /> : <Icon className="size-[22px]" aria-hidden="true" />}
                {t(key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
