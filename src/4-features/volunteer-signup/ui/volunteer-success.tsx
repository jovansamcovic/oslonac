import { HeartHandshake } from "lucide-react";
import { useTranslations } from "next-intl";

export function VolunteerSuccess({ name }: { name: string }) {
  const t = useTranslations("VolunteerSignup.success");

  return (
    <div className="flex flex-col items-center gap-3 rounded-[28px] bg-[var(--sage-soft)] px-6 py-10 text-center animate-pop-in">
      <HeartHandshake className="size-10 text-[var(--sage-deep)]" aria-hidden="true" />
      <p className="font-display text-2xl text-[var(--teal)]">{t("title", { name })}</p>
      <p className="max-w-sm text-sm leading-relaxed text-[var(--teal)]/75">{t("text")}</p>
    </div>
  );
}
