"use client";

import { HeartHandshake, Home, MessageCircleHeart, Users } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";

const ITEMS = [
  { href: "/", key: "home", icon: Home },
  { href: "/psiholozi", key: "psychologists", icon: HeartHandshake },
  { href: "/zatrazi-seansu", key: "request", icon: MessageCircleHeart },
  { href: "/grupe", key: "groups", icon: Users },
] as const;

/** Mobilni donji meni (kao u referentnom projektu — samo ispod md). */
export function BottomNavigation() {
  const t = useTranslations("BottomMenu");
  const pathname = usePathname();

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--cream)]/95 px-3 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto grid max-w-[480px] grid-cols-4 gap-1">
        {ITEMS.map(({ href, key, icon: Icon }) => {
          const active = isActive(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] transition-colors",
                  active ? "bg-[var(--sage-soft)] font-medium text-[var(--sage-deep)]" : "text-[var(--teal)]/60",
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
