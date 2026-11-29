import { useTranslations } from "next-intl";

import { RequestSummary, type SessionRequest } from "@/src/5-entities/session-request";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";
import { buttonBase, buttonSizes, buttonVariants, LogoMark } from "@/src/6-shared/ui";

/** Uspešno poslat zahtev: „Tu smo.“ — čeka se da se javi psiholog. */
export function SentState({ request }: { request: SessionRequest }) {
  const t = useTranslations("RequestFlow.sent");

  return (
    <div className="flex flex-col gap-6 animate-pop-in" role="status">
      <div className="shape-bowl relative flex flex-col items-center gap-4 bg-[var(--night)] px-6 pb-14 pt-8 text-center text-[var(--cream)]">
        <span className="stamp absolute right-5 top-5">{t("stamp")}</span>
        <LogoMark className="h-24 w-[106px]" base="var(--lime)" />
        <h2 className="font-display text-[clamp(2.2rem,11vw,3rem)] leading-[0.92]">{t("title")}</h2>
        <p className="max-w-sm text-[15px] leading-relaxed text-[var(--cream)]/90">{t("text")}</p>
      </div>
      <RequestSummary request={request} />
      <p className="text-sm leading-relaxed text-[var(--night)]/80">{t("profileHint")}</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Link href="/profil" className={cn(buttonBase, buttonSizes.lg, buttonVariants.primary, "flex-1")}>{t("toProfile")}</Link>
        <Link href="/" className={cn(buttonBase, buttonSizes.lg, buttonVariants.ghost, "flex-1")}>{t("toHome")}</Link>
      </div>
    </div>
  );
}
