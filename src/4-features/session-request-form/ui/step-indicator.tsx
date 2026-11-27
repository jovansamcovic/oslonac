import { useTranslations } from "next-intl";

import type { RequestStep } from "@/src/5-entities/session-request";
import { cn } from "@/src/6-shared/lib";

type StepIndicatorProps = { steps: RequestStep[]; current: number };

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  const t = useTranslations("RequestForm.steps");

  return (
    <ol className="flex gap-2" aria-label={t("label")}>
      {steps.map((step, index) => (
        <li key={step} className="flex flex-1 flex-col gap-1.5" aria-current={index === current ? "step" : undefined}>
          <span
            className={cn(
              "h-1.5 rounded-full transition-colors",
              index <= current ? "bg-[var(--sage-deep)]" : "bg-[var(--sand-deep)]",
            )}
          />
          <span className={cn("text-xs", index === current ? "font-medium text-[var(--teal)]" : "text-[var(--teal)]/50")}>
            {t(step)}
          </span>
        </li>
      ))}
    </ol>
  );
}
