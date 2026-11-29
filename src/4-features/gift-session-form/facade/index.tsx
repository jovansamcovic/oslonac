"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { type Psychologist, PsychologistMini } from "@/src/5-entities/psychologist";
import { createVoucher, useVouchers } from "@/src/5-entities/voucher";
import { useRouter } from "@/src/i18n/navigation";
import { cn, formatRsd } from "@/src/6-shared/lib";
import { Button, FormField, Input, Stepper } from "@/src/6-shared/ui";

type GiftSessionFormProps = { psychologists: Psychologist[]; initialSlug?: string };

/**
 * Pokloni seansu: biraš terapeuta (kao kod plaćene, ali BEZ termina), broj seansi i posvetu.
 * Termin kasnije dogovara osoba koja dobije vaučer.
 */
export function GiftSessionForm({ psychologists, initialSlug }: GiftSessionFormProps) {
  const t = useTranslations("GiftForm");
  const tFormat = useTranslations("Psychologist.format");
  const locale = useLocale();
  const router = useRouter();
  const { save } = useVouchers();

  const [slug, setSlug] = useState(
    psychologists.some((item) => item.slug === initialSlug) ? initialSlug! : psychologists[0]?.slug,
  );
  const [sessions, setSessions] = useState(1);
  const [dedication, setDedication] = useState("");

  const chosen = psychologists.find((item) => item.slug === slug);
  const total = chosen ? chosen.pricePerSession * sessions : 0;

  const submit = () => {
    if (!chosen) return;
    const voucher = createVoucher({ psychologistSlug: chosen.slug, pricePerSession: chosen.pricePerSession, sessions, dedication });
    save(voucher);
    router.push({ pathname: "/pokloni-seansu/uplata", query: { kod: voucher.code } });
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="flex flex-col gap-6"
    >
      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className="mb-3 text-sm font-medium text-[var(--teal)]">{t("choose")}</legend>
        {psychologists.map((psychologist) => {
          const selected = psychologist.slug === slug;
          return (
            <label
              key={psychologist.slug}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-3xl border-2 bg-white p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--clay)]",
                selected ? "border-[var(--teal)]" : "border-[var(--line)] hover:border-[var(--sage)]",
              )}
            >
              <input type="radio" name="psychologist" value={psychologist.slug} checked={selected} onChange={() => setSlug(psychologist.slug)} className="sr-only" />
              <div className="min-w-0 flex-1">
                <PsychologistMini psychologist={psychologist} />
                <p className="mt-2 text-xs text-[var(--teal)]/65">
                  {psychologist.approaches.join(", ")} · {psychologist.formats.map((format) => tFormat(format)).join(" / ")}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-semibold text-[var(--teal)]">{formatRsd(psychologist.pricePerSession, locale)}</p>
                <p className="text-xs text-[var(--teal)]/60">{t("perSession")}</p>
              </div>
            </label>
          );
        })}
      </fieldset>

      <div className="flex items-center justify-between gap-4 rounded-3xl border-2 border-[var(--night)] p-4">
        <span className="text-[15px] font-medium text-[var(--teal)]">{t("sessions")}</span>
        <Stepper value={sessions} onChange={setSessions} min={1} max={10} decreaseLabel={t("less")} increaseLabel={t("more")} />
      </div>

      <FormField label={t("dedication")} htmlFor="gift-dedication" optional={t("optional")} hint={t("dedicationHint")}>
        <Input id="gift-dedication" maxLength={120} value={dedication} onChange={(event) => setDedication(event.target.value)} placeholder={t("dedicationPlaceholder")} />
      </FormField>

      {/* Sticky (ne fixed): ostaje iznad donjeg menija dok je forma na ekranu, a ne prekriva footer */}
      <div className="sticky bottom-[calc(76px+env(safe-area-inset-bottom))] z-30 -mx-1 rounded-full bg-[var(--cream)] p-1 md:bottom-4">
        <div>
          <Button type="submit" size="lg" fullWidth disabled={!chosen} rightIcon={<ArrowRight className="size-5" aria-hidden="true" />}>
            {t("submit", { total: formatRsd(total, locale) })}
          </Button>
        </div>
      </div>
    </form>
  );
}
