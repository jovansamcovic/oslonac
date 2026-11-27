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
    <div className="flex flex-col gap-4 pb-28">
      {offers.map((offer, index) => (
        <OfferCard key={offer.id} offer={offer} selection={selection} onSelect={setSelection} isBestMatch={index === 0} />
      ))}

      {/* Na mobilnom stoji iznad BottomNavigation (visina ~81px) */}
      <div className="fixed inset-x-0 bottom-[calc(81px+env(safe-area-inset-bottom))] z-40 bg-gradient-to-t from-[var(--cream)] via-[var(--cream)] to-transparent px-5 pb-3 pt-8 md:bottom-0 md:pb-[calc(16px+env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-[640px]">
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
