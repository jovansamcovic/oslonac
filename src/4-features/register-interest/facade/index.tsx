"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

import { useStoredValue } from "@/src/6-shared/hooks";
import { Button } from "@/src/6-shared/ui";

const EMPTY: string[] = [];

/** Demo: lista prijava za događaje i grupe. TODO(BE): POST /feed/:id/registrations */
export function useRegistrations() {
  const [ids, setIds] = useStoredValue<string[]>("registrations", EMPTY);
  const toggle = (id: string) => setIds(ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  return { ids, has: (id: string) => ids.includes(id), toggle };
}

type RegisterInterestProps = { itemId: string; kind: "event" | "group"; full?: boolean };

/** „Prijavi se“ za događaj / „Pridruži se“ grupi. */
export function RegisterInterest({ itemId, kind, full }: RegisterInterestProps) {
  const t = useTranslations("RegisterInterest");
  const { has, toggle } = useRegistrations();
  const registered = has(itemId);

  if (full && !registered) {
    return <Button size="md" variant="secondary" disabled>{t("full")}</Button>;
  }

  return (
    <Button
      size="md"
      variant={registered ? "secondary" : "primary"}
      aria-pressed={registered}
      onClick={() => toggle(itemId)}
      leftIcon={registered ? <Check className="size-4" aria-hidden="true" /> : undefined}
    >
      {registered ? t("registered") : t(kind)}
    </Button>
  );
}
