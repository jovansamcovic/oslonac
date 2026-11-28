"use client";

import { useStoredValue } from "@/src/6-shared/hooks";

import type { SessionRequest } from "./types";

/**
 * Aktivan zahtev za besplatnu seansu — vidi se na profilu dok ga neko ne prihvati.
 * Demo: čuva se u browseru. TODO(BE): GET /me/requests?status=active
 */
export function useActiveRequest() {
  const [request, setRequest] = useStoredValue<SessionRequest | null>("active-request", null);
  return { request, save: (next: SessionRequest) => setRequest(next), clear: () => setRequest(null) };
}
