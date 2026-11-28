import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { RequestSummary, type SessionRequest } from "@/src/5-entities/session-request";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";
import { buttonBase, buttonSizes, buttonVariants } from "@/src/6-shared/ui";

/** Uspešno poslat zahtev: čeka se da se javi psiholog. */
export function SentState({ request }: { request: SessionRequest }) {
  const t = useTranslations("RequestFlow.sent");

  return (
    <div className="flex flex-col gap-6 animate-pop-in" role="status">
      <div className="flex flex-col items-center gap-3 rounded-[32px] bg-[var(--sage-soft)] px-6 py-10 text-center">
        <CheckCircle2 className="size-12 text-[var(--sage-deep)]" aria-hidden="true" />
        <h2 className="font-display text-3xl text-[var(--teal)]">{t("title")}</h2>
        <p className="max-w-sm text-[15px] leading-relaxed text-[var(--teal)]/80">{t("text")}</p>
      </div>
      <RequestSummary request={request} />
      <p className="text-sm leading-relaxed text-[var(--teal)]/70">{t("profileHint")}</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Link href="/profil" className={cn(buttonBase, buttonSizes.lg, buttonVariants.primary, "flex-1")}>{t("toProfile")}</Link>
        <Link href="/" className={cn(buttonBase, buttonSizes.lg, buttonVariants.ghost, "flex-1")}>{t("toHome")}</Link>
      </div>
    </div>
  );
}
