"use client";

import { useTranslations } from "next-intl";

import { ChooseOffer } from "@/src/4-features/choose-offer";
import { CrisisHelp } from "@/src/4-features/crisis-help";
import { SessionRequestForm } from "@/src/4-features/session-request-form";
import { RequestSummary } from "@/src/5-entities/session-request";
import type { TopicId } from "@/src/5-entities/topic";
import { Button, SectionHeading } from "@/src/6-shared/ui";

import { useSessionRequestFlow } from "../hooks/useSessionRequestFlow";
import { Confirmation } from "../ui/confirmation";
import { WaitingState } from "../ui/waiting-state";

export function SessionRequestFlow({ initialTopics }: { initialTopics?: TopicId[] }) {
  const t = useTranslations("RequestFlow");
  const flow = useSessionRequestFlow();

  if (flow.status === "confirmed" && flow.chosenOffer && flow.chosenSlot && flow.request) {
    return <Confirmation offer={flow.chosenOffer} slot={flow.chosenSlot} nickname={flow.request.nickname} onRestart={flow.restart} />;
  }

  if (flow.status === "waiting") return <WaitingState />;

  if (flow.status === "offers" && flow.request) {
    return (
      <div className="flex flex-col gap-6">
        <SectionHeading
          eyebrow={t("offers.eyebrow")}
          title={t("offers.title", { count: flow.offers.length })}
          description={t("offers.text")}
        />
        <RequestSummary request={flow.request} />
        {flow.offers.length > 0 ? (
          <ChooseOffer offers={flow.offers} onConfirm={flow.confirm} />
        ) : (
          <div className="flex flex-col items-start gap-3 rounded-[28px] bg-white p-6">
            <p className="font-display text-xl text-[var(--teal)]">{t("offers.emptyTitle")}</p>
            <p className="text-sm text-[var(--teal)]/70">{t("offers.emptyText")}</p>
            <Button variant="secondary" onClick={flow.restart}>{t("offers.edit")}</Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <CrisisHelp variant="banner" />
      <div className="rounded-[32px] bg-white p-6 sm:p-8">
        <SessionRequestForm initialTopics={initialTopics} onSubmit={flow.submit} />
      </div>
    </div>
  );
}
