import { useState } from "react";

import { type SessionRequest, type SessionRequestDraft, useActiveRequest } from "@/src/5-entities/session-request";
import { createId } from "@/src/6-shared/lib";

/**
 * Tok besplatnog zahteva: draft → sent.
 * Posle slanja korisnik dobija potvrdu da je zahtev poslat i da čeka da se neko javi;
 * aktivan zahtev i predlozi termina se prate na profilu.
 * Kada BE bude gotov: submit = POST /requests.
 */
export function useSessionRequestFlow() {
  const { save } = useActiveRequest();
  const [sent, setSent] = useState<SessionRequest | null>(null);

  const submit = (draft: SessionRequestDraft) => {
    const created: SessionRequest = { ...draft, id: createId("req"), createdAt: new Date().toISOString(), status: "waiting" };
    save(created);
    setSent(created);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { sent, submit, restart: () => setSent(null) };
}
