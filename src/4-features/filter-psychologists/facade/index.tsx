"use client";

import { useTranslations } from "next-intl";

import type { PsychologistFilters } from "@/src/5-entities/psychologist";
import { useTopicOptions } from "@/src/5-entities/topic";
import { ChipGroup, SegmentedControl } from "@/src/6-shared/ui";

type FilterPsychologistsProps = {
  value: PsychologistFilters;
  onChange: (value: PsychologistFilters) => void;
};

export function FilterPsychologists({ value, onChange }: FilterPsychologistsProps) {
  const t = useTranslations("Filters");
  const topicOptions = useTopicOptions();

  return (
    <div className="flex flex-col gap-5 rounded-[28px] bg-[var(--sand)]/50 p-5">
      <div className="flex flex-col gap-2.5">
        <span className="text-sm font-medium text-[var(--teal)]">{t("topics")}</span>
        <ChipGroup
          ariaLabel={t("topics")}
          options={topicOptions}
          value={value.topics}
          onChange={(topics) => onChange({ ...value, topics })}
        />
      </div>
      <div className="flex max-w-md flex-col gap-2.5">
        <span className="text-sm font-medium text-[var(--teal)]">{t("format")}</span>
        <SegmentedControl
          ariaLabel={t("format")}
          value={value.format}
          onChange={(format) => onChange({ ...value, format })}
          options={[
            { value: "any", label: t("any") },
            { value: "online", label: t("online") },
            { value: "in-person", label: t("inPerson") },
          ]}
        />
      </div>
    </div>
  );
}
