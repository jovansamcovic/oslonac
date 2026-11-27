import { useTranslations } from "next-intl";

export function WaitingState() {
  const t = useTranslations("RequestFlow.waiting");

  return (
    <div className="flex flex-col items-center gap-5 rounded-[32px] bg-white px-6 py-14 text-center" role="status">
      <div className="relative grid size-20 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-[var(--sage-soft)]" />
        <span className="relative size-10 rounded-full bg-[var(--sage-deep)]" />
      </div>
      <p className="font-display text-2xl text-[var(--teal)]">{t("title")}</p>
      <p className="max-w-sm text-sm leading-relaxed text-[var(--teal)]/70">{t("text")}</p>
    </div>
  );
}
