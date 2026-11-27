import { useState } from "react";

import { generateMockOffers, type Offer, type OfferSelection } from "@/src/5-entities/offer";
import type { SessionRequest, SessionRequestDraft, SessionRequestStatus } from "@/src/5-entities/session-request";
import { createId, sleep } from "@/src/6-shared/lib";

/**
 * Tok zahteva: draft → waiting (psiholozi čitaju) → offers → confirmed.
 * Kada BE bude gotov: submit = POST /requests, offers = polling/websocket.
 */
export function useSessionRequestFlow() {
  const [status, setStatus] = useState<SessionRequestStatus>("draft");
  const [request, setRequest] = useState<SessionRequest | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selection, setSelection] = useState<OfferSelection | null>(null);

  const submit = async (draft: SessionRequestDraft) => {
    const created: SessionRequest = { ...draft, id: createId("req"), createdAt: new Date().toISOString(), status: "waiting" };
    setRequest(created);
    setStatus("waiting");
    window.scrollTo({ top: 0, behavior: "smooth" });

    await sleep(2200);
    setOffers(generateMockOffers(created));
    setStatus("offers");
  };

  const confirm = (chosen: OfferSelection) => {
    setSelection(chosen);
    setStatus("confirmed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restart = () => {
    setStatus("draft");
    setRequest(null);
    setOffers([]);
    setSelection(null);
  };

  const chosenOffer = offers.find((offer) => offer.id === selection?.offerId) ?? null;
  const chosenSlot = chosenOffer?.slots.find((slot) => slot.id === selection?.slotId) ?? null;

  return { status, request, offers, chosenOffer, chosenSlot, submit, confirm, restart };
}
