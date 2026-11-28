"use client";

import { useEffect } from "react";

import type { SessionRequest } from "@/src/5-entities/session-request";
import { useStoredValue } from "@/src/6-shared/hooks";

import { generateMockOffers } from "../mock/generate-offers";
import type { Offer } from "./types";

/** Demo: koliko posle slanja zahteva „stižu“ predlozi termina. */
export const DEMO_OFFER_DELAY_MS = 12_000;

const EMPTY: Offer[] = [];

/**
 * Predlozi termina za aktivan zahtev. U demo verziji se generišu posle par sekundi i čuvaju u browseru.
 * TODO(BE): GET /requests/:id/offers + push obaveštenje kada stigne novi predlog.
 */
export function useRequestOffers(request: SessionRequest | null) {
  const [offers, setOffers] = useStoredValue<Offer[]>("request-offers", EMPTY);
  const current = request ? offers.filter((offer) => offer.requestId === request.id) : EMPTY;
  const pending = Boolean(request && request.status === "waiting" && current.length === 0);

  useEffect(() => {
    if (!request || !pending) return;
    const wait = Math.max(0, new Date(request.createdAt).getTime() + DEMO_OFFER_DELAY_MS - Date.now());
    const timer = window.setTimeout(() => setOffers(generateMockOffers(request)), wait);
    return () => window.clearTimeout(timer);
  }, [request, pending, setOffers]);

  return { offers: current, pending, clear: () => setOffers(null) };
}
