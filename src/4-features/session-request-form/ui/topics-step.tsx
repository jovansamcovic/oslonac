"use client";

import { useTranslations } from "next-intl";

import type { RequestErrors, SessionRequestDraft } from "@/src/5-entities/session-request";
import { useTopicOptions } from "@/src/5-entities/topic";
import { ChipGroup, FormField, Textarea } from "@/src/6-shared/ui";

type StepProps = {
  draft: SessionRequestDraft;
  errors: RequestErrors;
  update: <K extends keyof SessionRequestDraft>(key: K, value: SessionRequestDraft[K]) => void;
};

export function TopicsStep({ draft, errors, update }: StepProps) {
  const t = useTranslations("RequestForm");
  const topicOptions = useTopicOptions();

  return (
    <div className="flex flex-col gap-6">
      <FormField label={t("topics.label")} hint={t("topics.hint")} error={errors.topics && t(`errors.${errors.topics}`)}>
        <ChipGroup ariaLabel={t("topics.label")} options={topicOptions} value={draft.topics} max={3} onChange={(value) => update("topics", value)} />
      </FormField>
      <FormField label={t("note.label")} htmlFor="note" hint={t("note.hint")} optional={t("optional")}>
        <Textarea
          id="note"
          maxLength={400}
          placeholder={t("note.placeholder")}
          value={draft.note}
          onChange={(event) => update("note", event.target.value)}
        />
      </FormField>
    </div>
  );
}

export type { StepProps };
