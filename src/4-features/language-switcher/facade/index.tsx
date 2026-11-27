"use client";

import { useLocale } from "next-intl";

import { usePathname, Link } from "@/src/i18n/navigation";
import { routing } from "@/src/i18n/routing";
import { cn } from "@/src/6-shared/lib";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label="Language" className="flex h-9 shrink-0 items-center rounded-full bg-[var(--sand)] p-1">
      {routing.locales.map((code) => (
        <Link
          key={code}
          href={pathname}
          locale={code}
          aria-current={locale === code ? "page" : undefined}
          className={cn(
            "grid h-7 min-w-9 place-items-center rounded-full px-2 text-xs font-semibold uppercase tracking-wide transition-colors",
            locale === code ? "bg-white text-[var(--teal)] shadow-sm" : "text-[var(--teal)]/55 hover:text-[var(--teal)]",
          )}
        >
          {code}
        </Link>
      ))}
    </nav>
  );
}
