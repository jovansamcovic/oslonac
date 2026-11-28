import { ArrowRight, Gift, HeartHandshake, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";

import { CrisisHelp } from "@/src/4-features/crisis-help";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";

const OPTIONS = [
  {
    key: "free",
    href: "/zatrazi-seansu",
    icon: HeartHandshake,
    card: "bg-[var(--teal)] text-[var(--cream)]",
    badge: "bg-white/15 text-[var(--cream)]",
    text: "text-[var(--cream)]/85",
  },
  {
    key: "paid",
    href: "/placena-seansa",
    icon: Wallet,
    card: "border border-[var(--line)] bg-white text-[var(--teal)]",
    badge: "bg-[var(--clay-soft)] text-[var(--clay-deep)]",
    text: "text-[var(--teal)]/75",
  },
  {
    key: "gift",
    href: "/pokloni-seansu",
    icon: Gift,
    card: "border-[1.5px] border-dashed border-[#E2B57A] bg-[#FFF7EC] text-[#3D2A10]",
    badge: "bg-[#FBE3C2] text-[#7A3E06]",
    text: "text-[#5A4325]",
  },
] as const;

/** „Zakaži“: besplatna (zahtev), plaćena (izbor sa liste) ili poklon seansa. */
export function ScheduleOptions() {
  const t = useTranslations("ScheduleOptions");

  return (
    <div className="flex flex-col gap-3">
      {OPTIONS.map(({ key, href, icon: Icon, card, badge, text }) => (
        <Link
          key={key}
          href={href}
          className={cn(
            "group flex flex-col gap-2.5 rounded-[28px] p-5 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clay)]",
            card,
          )}
        >
          <span className="flex items-center justify-between">
            <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em]", badge)}>
              <Icon className="size-3.5" aria-hidden="true" />
              {t(`${key}.badge`)}
            </span>
            <ArrowRight className="size-5 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl">{t(`${key}.title`)}</span>
          <span className={cn("text-[15px] leading-relaxed", text)}>{t(`${key}.text`)}</span>
        </Link>
      ))}
      <CrisisHelp variant="banner" className="mt-3" />
    </div>
  );
}
