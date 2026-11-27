"use client";

import { useTranslations } from "next-intl";

import { DAY_PARTS, WEEKDAYS } from "@/src/5-entities/session-request";
import { ChipGroup, FormField, SegmentedControl } from "@/src/6-shared/ui";

import type { StepProps } from "./topics-step";

export function AvailabilityStep({ draft, errors, update }: StepProps) {
  const t = useTranslations("RequestForm");
  const tDay = useTranslations("DayParts");
  const tWeek = useTranslations("Weekdays");
  const tFilter = useTranslations("Filters");

  return (
    <div className="flex flex-col gap-6">
      <FormField label={t("format.label")} hint={t("format.hint")}>
        <SegmentedControl
          ariaLabel={t("format.label")}
          value={draft.format}
          onChange={(value) => update("format", value)}
          options={[
            { value: "any", label: tFilter("any") },
            { value: "online", label: tFilter("online") },
            { value: "in-person", label: tFilter("inPerson") },
          ]}
        />
      </FormField>
      <FormField label={t("weekdays.label")} error={errors.weekdays && t(`errors.${errors.weekdays}`)}>
        <ChipGroup
          ariaLabel={t("weekdays.label")}
          options={WEEKDAYS.map((day) => ({ value: day, label: tWeek(day) }))}
          value={draft.weekdays}
          onChange={(value) => update("weekdays", value)}
        />
      </FormField>
      <FormField label={t("dayParts.label")} error={errors.dayParts && t(`errors.${errors.dayParts}`)}>
        <ChipGroup
          ariaLabel={t("dayParts.label")}
          options={DAY_PARTS.map((part) => ({ value: part, label: tDay(part) }))}
          value={draft.dayParts}
          onChange={(value) => update("dayParts", value)}
        />
      </FormField>
    </div>
  );
}
