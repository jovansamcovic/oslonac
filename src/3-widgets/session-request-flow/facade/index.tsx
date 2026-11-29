"use client";

import { CrisisHelp } from "@/src/4-features/crisis-help";
import { SessionRequestForm } from "@/src/4-features/session-request-form";
import type { TopicId } from "@/src/5-entities/topic";

import { useSessionRequestFlow } from "../hooks/useSessionRequestFlow";
import { SentState } from "../ui/sent-state";

export function SessionRequestFlow({ initialTopics }: { initialTopics?: TopicId[] }) {
  const flow = useSessionRequestFlow();

  if (flow.sent) return <SentState request={flow.sent} />;

  return (
    <div className="flex flex-col gap-6">
      <CrisisHelp variant="banner" />
      <div className="rounded-[32px] border-2 border-[var(--night)] p-5 sm:p-8">
        <SessionRequestForm initialTopics={initialTopics} onSubmit={flow.submit} />
      </div>
    </div>
  );
}
