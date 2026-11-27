"use client";

import { MapPin, Video } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn, useFormatDate } from "@/src/6-shared/lib";

import type { TimeSlot } from "../model/types";

type SlotOptionProps = {
  slot: TimeSlot;
  selected: boolean;
  onSelect: () => void;
};

export function SlotOption({ slot, selected, onSelect }: SlotOptionProps) {
  const formatDate = useFormatDate();
  const t = useTranslations("Psychologist.format");
  const date = new Date(slot.start);
  const FormatIcon = slot.format === "online" ? Video : MapPin;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clay)]",
        selected
          ? "border-[var(--teal)] bg-[var(--teal)] text-[var(--cream)]"
          : "border-[var(--line)] bg-white text-[var(--teal)] hover:border-[var(--sage-deep)]",
      )}
    >
      <span className="flex flex-col">
        <span className="font-medium capitalize">
          {formatDate(date, { weekday: "long", day: "numeric", month: "long" })}
        </span>
        <span className={cn("text-sm", selected ? "text-[var(--cream)]/75" : "text-[var(--teal)]/60")}>
          {formatDate(date, { hour: "2-digit", minute: "2-digit" })} · {slot.durationMinutes} min
        </span>
      </span>
      <span className={cn("inline-flex items-center gap-1.5 text-xs", selected ? "text-[var(--cream)]/85" : "text-[var(--sage-deep)]")}>
        <FormatIcon className="size-4" aria-hidden="true" />
        {t(slot.format)}
      </span>
    </button>
  );
}
