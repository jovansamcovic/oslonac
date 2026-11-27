"use client";

import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { useTranslations } from "next-intl";

import type { SessionRequestDraft } from "@/src/5-entities/session-request";
import type { TopicId } from "@/src/5-entities/topic";
import { Button } from "@/src/6-shared/ui";

import { STEPS, useRequestForm } from "../hooks/useRequestForm";
import { AvailabilityStep } from "../ui/availability-step";
import { ContactStep } from "../ui/contact-step";
import { StepIndicator } from "../ui/step-indicator";
import { TopicsStep } from "../ui/topics-step";

type SessionRequestFormProps = {
  initialTopics?: TopicId[];
  submitting?: boolean;
  onSubmit: (draft: SessionRequestDraft) => void;
};

export function SessionRequestForm({ initialTopics, submitting, onSubmit }: SessionRequestFormProps) {
  const t = useTranslations("RequestForm");
  const form = useRequestForm({ initialTopics, onSubmit });

  const StepComponent = { topics: TopicsStep, availability: AvailabilityStep, contact: ContactStep }[form.step];

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        form.next();
      }}
      className="flex flex-col gap-7"
    >
      <StepIndicator steps={STEPS} current={form.stepIndex} />

      <div>
        <h2 className="font-display text-2xl text-[var(--teal)]">{t(`titles.${form.step}`)}</h2>
        <p className="mt-1 text-sm text-[var(--teal)]/65">{t(`subtitles.${form.step}`)}</p>
      </div>

      <StepComponent draft={form.draft} errors={form.errors} update={form.update} />

      <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
        {form.stepIndex > 0 ? (
          <Button variant="ghost" onClick={form.back} leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}>
            {t("back")}
          </Button>
        ) : (
          <span />
        )}
        <Button
          type="submit"
          disabled={submitting}
          rightIcon={form.isLast ? <Send className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
        >
          {form.isLast ? t("submit") : t("next")}
        </Button>
      </div>
    </form>
  );
}
