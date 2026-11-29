import { useTranslations } from "next-intl";

const STEPS = ["request", "offers", "choose", "talk"] as const;

/** Lista koraka — koristi se i na početnoj i u sheet-u iz donjeg menija. */
export function HowItWorksSteps() {
  const t = useTranslations("HowItWorks.steps");

  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {STEPS.map((step, index) => (
        <li key={step} className="flex gap-4 rounded-[28px] border-2 border-[var(--night)] p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--sage-soft)] font-display text-lg text-[var(--sage-deep)]">
            {index + 1}
          </span>
          <div>
            <p className="font-display text-lg text-[var(--teal)]">{t(`${step}.title`)}</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--teal)]/70">{t(`${step}.text`)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
