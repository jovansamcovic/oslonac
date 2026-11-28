"use client";

import { CalendarPlus, Home, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";

/** Početna · Zakaži · Profil */
const ITEMS = [
  { href: "/", key: "home", icon: Home, match: ["/"] },
  { href: "/zakazi", key: "schedule", icon: CalendarPlus, match: ["/zakazi", "/zatrazi-seansu", "/placena-seansa", "/pokloni-seansu"] },
  { href: "/profil", key: "profile", icon: UserRound, match: ["/profil"] },
] as const;

/** Mobilni donji meni (samo ispod md). */
export function BottomNavigation() {
  const t = useTranslations("BottomMenu");
  const pathname = usePathname();

  const isActive = (match: readonly string[]) =>
    match.some((path) => (path === "/" ? pathname === "/" : pathname.startsWith(path)));

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--cream)]/95 px-3 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden print:hidden"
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
                  "flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] transition-colors",
                  active ? "bg-[var(--sage-soft)] font-semibold text-[#33573F]" : "text-[var(--teal)]/70",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {t(key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
