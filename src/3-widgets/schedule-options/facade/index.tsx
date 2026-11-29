import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { CrisisHelp } from "@/src/4-features/crisis-help";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";
import { LogoMark } from "@/src/6-shared/ui";

const linkBase =
  "group relative flex flex-col gap-2 p-5 text-[var(--night)] transition-transform hover:-translate-y-0.5 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]";

/** „Zakaži“: prvi razgovor (besplatno), plaćena seansa ili poklon. Svaka opcija ima svoj oblik brenda. */
export function ScheduleOptions() {
  const t = useTranslations("ScheduleOptions");

  return (
    <div className="flex flex-col gap-3">
      {/* Besplatno: luk + pečat */}
      <Link href="/zatrazi-seansu" className={cn(linkBase, "rounded-[140px_140px_24px_24px/64px_64px_24px_24px] bg-[var(--lime)] pt-9")}>
        <span className="stamp absolute right-4 top-4 bg-[var(--night)] text-[var(--lime)]">{t("free.badge")}</span>
        <span className="flex items-center justify-between gap-3">
          <span className="font-display text-[26px] leading-none">{t("free.title")}</span>
          <ArrowRight className="size-5 shrink-0 transition group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
        <span className="text-[15px] leading-relaxed">{t("free.text")}</span>
      </Link>

      {/* Plaćeno: obris */}
      <Link href="/placena-seansa" className={cn(linkBase, "rounded-3xl border-2 border-[var(--night)]")}>
        <span className="flex items-center justify-between gap-3">
          <span className="font-display text-[22px] leading-none">{t("paid.title")}</span>
          <ArrowRight className="size-5 shrink-0 transition group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
        <span className="text-[15px] leading-relaxed">{t("paid.text")}</span>
      </Link>

      {/* Poklon: činija + znak */}
      <Link href="/pokloni-seansu" className={cn(linkBase, "shape-bowl flex-row items-center gap-4 bg-[var(--lilac)] pb-9")}>
        <LogoMark className="h-12 w-[53px]" />
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="font-display text-[22px] leading-none">{t("gift.title")}</span>
          <span className="text-[15px] leading-relaxed">{t("gift.text")}</span>
        </span>
      </Link>

      <CrisisHelp variant="banner" className="mt-3" />
    </div>
  );
}
