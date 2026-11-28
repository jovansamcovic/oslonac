"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

import { useStoredValue } from "@/src/6-shared/hooks";
import { Button } from "@/src/6-shared/ui";

const EMPTY: string[] = [];

/** Korisnik označava okačenu vežbu / podsetnik kao urađen (vidi samo on). */
export function MarkExerciseDone({ itemId }: { itemId: string }) {
  const t = useTranslations("MarkExerciseDone");
  const [done, setDone] = useStoredValue<string[]>("exercises-done", EMPTY);
  const isDone = done.includes(itemId);

  return (
    <Button
      size="md"
      variant={isDone ? "primary" : "secondary"}
      aria-pressed={isDone}
      onClick={() => setDone(isDone ? done.filter((id) => id !== itemId) : [...done, itemId])}
      leftIcon={isDone ? <Check className="size-4" aria-hidden="true" /> : undefined}
    >
      {isDone ? t("done") : t("mark")}
    </Button>
  );
}
