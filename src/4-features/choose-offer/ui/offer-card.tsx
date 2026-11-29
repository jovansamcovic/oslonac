"use client";

import { Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { type Offer, type OfferSelection, SlotOption } from "@/src/5-entities/offer";
import { getPsychologistBySlug, PsychologistMini } from "@/src/5-entities/psychologist";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";

type OfferCardProps = {
  offer: Offer;
  selection: OfferSelection | null;
  onSelect: (selection: OfferSelection) => void;
  isBestMatch?: boolean;
};

export function OfferCard({ offer, selection, onSelect, isBestMatch }: OfferCardProps) {
  const locale = useLocale();
  const t = useTranslations("ChooseOffer");
  const psychologist = getPsychologistBySlug(offer.psychologistSlug);
  if (!psychologist) return null;

  const isActive = selection?.offerId === offer.id;

  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-[28px] border-2 bg-white p-5 animate-pop-in",
        isActive ? "border-[var(--ember)]" : "border-[var(--night)]/20",
      )}
    >
      {isBestMatch && (
        <span className="stamp self-start">
          <Sparkles className="size-3" aria-hidden="true" />
          {t("bestMatch")}
        </span>
      )}
      <PsychologistMini psychologist={psychologist} />
      <p className="rounded-2xl bg-[var(--sand)] p-4 text-[15px] italic leading-relaxed text-[var(--night)]">
        „{offer.message[locale === "en" ? "en" : "sr"]}“
      </p>
      <div role="radiogroup" aria-label={t("slotsLabel", { name: psychologist.name })} className="flex flex-col gap-2">
        {offer.slots.map((slot) => (
          <SlotOption
            key={slot.id}
            slot={slot}
            selected={isActive && selection?.slotId === slot.id}
            onSelect={() => onSelect({ offerId: offer.id, slotId: slot.id })}
          />
        ))}
      </div>
      <Link href={`/psiholozi/${psychologist.slug}`} target="_blank" className="self-start text-sm font-semibold text-[var(--night)] underline underline-offset-4">
        {t("viewProfile")}
      </Link>
    </article>
  );
}
