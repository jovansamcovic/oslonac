"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";

import type { Offer, OfferSelection } from "@/src/5-entities/offer";
import { Button } from "@/src/6-shared/ui";

import { OfferCard } from "../ui/offer-card";

type ChooseOfferProps = {
  offers: Offer[];
  onConfirm: (selection: OfferSelection) => void;
};

export function ChooseOffer({ offers, onConfirm }: ChooseOfferProps) {
  const t = useTranslations("ChooseOffer");
  const [selection, setSelection] = useState<OfferSelection | null>(null);

  return (
    <div className="flex flex-col gap-4">
      {offers.map((offer, index) => (
        <OfferCard key={offer.id} offer={offer} selection={selection} onSelect={setSelection} isBestMatch={index === 0} />
      ))}

      {/* Sticky (ne fixed): lepi se iznad donjeg menija (~72px) samo dok je lista na ekranu, pa ne prekriva ostatak stranice */}
      <div className="sticky bottom-[calc(76px+env(safe-area-inset-bottom))] z-30 -mx-1 rounded-full bg-[var(--cream)] p-1 md:bottom-4">
        <div>
          <Button
            size="lg"
            fullWidth
            disabled={!selection}
            onClick={() => selection && onConfirm(selection)}
            leftIcon={<CheckCircle2 className="size-5" aria-hidden="true" />}
          >
            {selection ? t("confirm") : t("pickSlot")}
          </Button>
        </div>
      </div>
    </div>
  );
}
