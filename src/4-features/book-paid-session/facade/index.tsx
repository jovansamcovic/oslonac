"use client";

import { useMemo, useState } from "react";
import { CalendarCheck2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { getAvailableSlots, useBookings } from "@/src/5-entities/booking";
import { type Psychologist, PsychologistMini } from "@/src/5-entities/psychologist";
import { Link } from "@/src/i18n/navigation";
import { cn, createId, formatRsd, useFormatDate } from "@/src/6-shared/lib";
import { Button, buttonBase, buttonSizes, buttonVariants, Sheet } from "@/src/6-shared/ui";

/**
 * Plaćena seansa: izbor termina iz slobodnih i potvrda.
 * TODO(BE): POST /bookings + plaćanje (kartica / uplatnica) pre potvrde.
 */
export function BookPaidSession({ psychologist, variant = "primary" }: { psychologist: Psychologist; variant?: "primary" | "secondary" }) {
  const t = useTranslations("BookPaid");
  const tFormat = useTranslations("Psychologist.format");
  const locale = useLocale();
  const formatDate = useFormatDate();
  const { add } = useBookings();

  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const slots = useMemo(() => (open ? getAvailableSlots(psychologist, new Date()) : []), [open, psychologist]);

  const close = () => {
    setOpen(false);
    setPicked(null);
    setDone(false);
  };

  const confirm = () => {
    const slot = slots.find((item) => item.start === picked);
    if (!slot) return;
    add({ id: createId("bk"), psychologistSlug: psychologist.slug, start: slot.start, durationMinutes: 50, format: slot.format, paid: true, price: psychologist.pricePerSession });
    setDone(true);
  };

  return (
    <>
      <Button size="md" variant={variant} onClick={() => setOpen(true)} aria-haspopup="dialog">{t("open")}</Button>
      <Sheet open={open} onClose={close} title={done ? t("doneTitle") : t("title")} closeLabel={t("close")}>
        {done ? (
          <div className="flex flex-col items-center gap-4 py-4 text-center">
            <CalendarCheck2 className="size-12 text-[var(--sage-deep)]" aria-hidden="true" />
            <p className="max-w-sm text-[15px] leading-relaxed text-[var(--teal)]/80">{t("doneText", { name: psychologist.name })}</p>
            <Link href="/profil" onClick={close} className={cn(buttonBase, buttonSizes.md, buttonVariants.primary)}>{t("toProfile")}</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1"><PsychologistMini psychologist={psychologist} /></div>
              <p className="shrink-0 whitespace-nowrap font-semibold text-[var(--night)]">{formatRsd(psychologist.pricePerSession, locale)}</p>
            </div>
            <div role="radiogroup" aria-label={t("slots")} className="grid grid-cols-2 gap-2">
              {slots.map((slot) => {
                const active = picked === slot.start;
                return (
                  <button
                    key={slot.start}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPicked(slot.start)}
                    className={cn(
                      "flex flex-col items-start gap-0.5 rounded-2xl border-2 px-3 py-2.5 text-left transition-colors",
                      active ? "border-[var(--teal)] bg-[var(--teal)] text-[var(--cream)]" : "border-[var(--line)] bg-white text-[var(--teal)] hover:border-[var(--sage)]",
                    )}
                  >
                    <span className="text-sm font-semibold capitalize">{formatDate(slot.start, { weekday: "short", day: "numeric", month: "short" })}</span>
                    <span className="text-xs opacity-80">{formatDate(slot.start, { hour: "2-digit", minute: "2-digit" })} · {tFormat(slot.format)}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs leading-relaxed text-[var(--teal)]/60">{t("note")}</p>
            <Button size="lg" fullWidth disabled={!picked} onClick={confirm}>
              {picked ? t("confirm", { price: formatRsd(psychologist.pricePerSession, locale) }) : t("pick")}
            </Button>
          </div>
        )}
      </Sheet>
    </>
  );
}
