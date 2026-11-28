"use client";

import { useTranslations } from "next-intl";

import { useStoredValue } from "@/src/6-shared/hooks";
import { Button } from "@/src/6-shared/ui";

type Answer = "yes" | "no";
const EMPTY: Record<string, Answer> = {};

/**
 * Potvrda dolaska dan pre termina. Ako korisnik ne može, termin se oslobađa za nekog drugog.
 * TODO(BE): POST /bookings/:id/attendance
 */
export function ConfirmAttendance({ bookingId }: { bookingId: string }) {
  const t = useTranslations("ConfirmAttendance");
  const [answers, setAnswers] = useStoredValue<Record<string, Answer>>("attendance", EMPTY);
  const answer = answers[bookingId];

  if (answer) {
    return (
      <p role="status" className="text-sm font-medium text-[var(--sage-deep)]">
        {answer === "yes" ? t("confirmed") : t("released")}{" "}
        <button type="button" className="ml-1 text-[var(--teal)]/60 underline" onClick={() => setAnswers(Object.fromEntries(Object.entries(answers).filter(([id]) => id !== bookingId)))}>
          {t("undo")}
        </button>
      </p>
    );
  }

  return (
    <>
      <Button size="md" onClick={() => setAnswers({ ...answers, [bookingId]: "yes" })}>{t("yes")}</Button>
      <Button size="md" variant="secondary" onClick={() => setAnswers({ ...answers, [bookingId]: "no" })}>{t("no")}</Button>
    </>
  );
}
