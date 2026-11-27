"use client";

import { Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { type Offer, type OfferSelection, SlotOption } from "@/src/5-entities/offer";
import { getPsychologistBySlug, PsychologistMini } from "@/src/5-entities/psychologist";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";
import { Badge } from "@/src/6-shared/ui";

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
        "flex flex-col gap-4 rounded-[28px] border bg-white p-5 transition-shadow animate-pop-in",
        isActive ? "border-[var(--teal)] shadow-[0_12px_32px_-16px_rgba(31,58,61,0.4)]" : "border-[var(--line)]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <PsychologistMini psychologist={psychologist} />
        </div>
        {isBestMatch && (
          <Badge tone="clay" className="shrink-0 whitespace-nowrap" icon={<Sparkles className="size-3" aria-hidden="true" />}>
            {t("bestMatch")}
          </Badge>
        )}
      </div>
      <p className="rounded-2xl bg-[var(--sand)]/50 p-4 text-[15px] italic leading-relaxed text-[var(--teal)]/80">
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
      <Link href={`/psiholozi/${psychologist.slug}`} target="_blank" className="text-sm text-[var(--sage-deep)] underline-offset-4 hover:underline">
        {t("viewProfile")}
      </Link>
    </article>
  );
}
