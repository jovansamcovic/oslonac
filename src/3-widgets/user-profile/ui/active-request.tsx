"use client";

import { Hourglass, MessageCircleHeart } from "lucide-react";
import { useTranslations } from "next-intl";

import { ChooseOffer } from "@/src/4-features/choose-offer";
import { useBookings } from "@/src/5-entities/booking";
import { type OfferSelection, useRequestOffers } from "@/src/5-entities/offer";
import { RequestSummary, useActiveRequest } from "@/src/5-entities/session-request";
import { Link } from "@/src/i18n/navigation";
import { cn, createId } from "@/src/6-shared/lib";
import { Button, buttonBase, buttonSizes, buttonVariants, EmptyState } from "@/src/6-shared/ui";

/** Aktivan zahtev za besplatnu seansu + predlozi termina kada stignu. */
export function ActiveRequest() {
  const t = useTranslations("Profile.request");
  const { request, clear } = useActiveRequest();
  const { offers, pending, clear: clearOffers } = useRequestOffers(request);
  const { add } = useBookings();

  if (!request) {
    return (
      <EmptyState
        icon={<MessageCircleHeart />}
        title={t("emptyTitle")}
        description={t("emptyText")}
        action={<Link href="/zatrazi-seansu" className={cn(buttonBase, buttonSizes.md, buttonVariants.primary)}>{t("emptyAction")}</Link>}
      />
    );
  }

  const cancel = () => {
    clear();
    clearOffers();
  };

  const confirm = ({ offerId, slotId }: OfferSelection) => {
    const offer = offers.find((item) => item.id === offerId);
    const slot = offer?.slots.find((item) => item.id === slotId);
    if (!offer || !slot) return;
    add({ id: createId("bk"), psychologistSlug: offer.psychologistSlug, start: slot.start, durationMinutes: slot.durationMinutes, format: slot.format, paid: false });
    cancel();
  };

  return (
    <div className="flex flex-col gap-4 rounded-[28px] border border-[var(--line)] bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-[var(--sage-soft)] px-2.5 py-1 text-xs font-semibold text-[#33573F]">{t("badge")}</span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
            pending ? "bg-[var(--sand)] text-[var(--teal)]" : "bg-[#FFF1DE] text-[#7A3F06]",
          )}
        >
          {pending && <Hourglass className="size-3.5" aria-hidden="true" />}
          {pending ? t("waiting") : t("offers", { count: offers.length })}
        </span>
      </div>

      <RequestSummary request={request} />

      {pending ? (
        <p className="text-sm leading-relaxed text-[var(--teal)]/70" role="status">{t("waitingText")}</p>
      ) : offers.length > 0 ? (
        <ChooseOffer offers={offers} onConfirm={confirm} />
      ) : (
        <p className="text-sm leading-relaxed text-[var(--teal)]/70">{t("noOffers")}</p>
      )}

      <div className="flex flex-wrap justify-between gap-2 border-t border-[var(--line)] pt-3">
        <Link href="/zatrazi-seansu" className={cn(buttonBase, buttonSizes.md, buttonVariants.ghost)}>{t("new")}</Link>
        <Button variant="ghost" className="text-[var(--clay-deep)]" onClick={cancel}>{t("cancel")}</Button>
      </div>
    </div>
  );
}
