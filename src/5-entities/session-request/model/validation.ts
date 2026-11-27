import type { SessionRequestDraft } from "./types";

export type RequestStep = "topics" | "availability" | "contact";

export type RequestErrors = Partial<Record<keyof SessionRequestDraft, string>>;

/** Vraća ključeve prevoda (namespace "RequestForm.errors"), ne gotov tekst. */
export function validateStep(step: RequestStep, draft: SessionRequestDraft): RequestErrors {
  const errors: RequestErrors = {};

  if (step === "topics" && draft.topics.length === 0) errors.topics = "topicsRequired";

  if (step === "availability") {
    if (draft.dayParts.length === 0) errors.dayParts = "dayPartsRequired";
    if (draft.weekdays.length === 0) errors.weekdays = "weekdaysRequired";
  }

  if (step === "contact") {
    if (draft.nickname.trim().length < 2) errors.nickname = "nicknameRequired";
    if (!/^\S+@\S+\.\S+$/.test(draft.contact.trim()) && !/^\+?[\d\s/-]{6,}$/.test(draft.contact.trim())) {
      errors.contact = "contactInvalid";
    }
    if (!draft.consent) errors.consent = "consentRequired";
  }

  return errors;
}
