import { useState } from "react";

import {
  EMPTY_REQUEST,
  type RequestErrors,
  type RequestStep,
  type SessionRequestDraft,
  validateStep,
} from "@/src/5-entities/session-request";
import type { TopicId } from "@/src/5-entities/topic";

export const STEPS: RequestStep[] = ["topics", "availability", "contact"];

type UseRequestFormOptions = {
  initialTopics?: TopicId[];
  onSubmit: (draft: SessionRequestDraft) => void;
};

export function useRequestForm({ initialTopics = [], onSubmit }: UseRequestFormOptions) {
  const [draft, setDraft] = useState<SessionRequestDraft>({ ...EMPTY_REQUEST, topics: initialTopics });
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<RequestErrors>({});

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  const update = <K extends keyof SessionRequestDraft>(key: K, value: SessionRequestDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const next = () => {
    const stepErrors = validateStep(step, draft);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    if (isLast) onSubmit(draft);
    else setStepIndex((index) => index + 1);
  };

  const back = () => setStepIndex((index) => Math.max(0, index - 1));

  return { draft, step, stepIndex, isLast, errors, update, next, back };
}
