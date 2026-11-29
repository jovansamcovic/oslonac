"use client";

import { cn } from "@/src/6-shared/lib";

export type ChoiceOption<T extends string> = { value: T; label: string };

type ChoiceChipsProps<T extends string> = {
  options: ChoiceOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
};

/** Jedan izbor, horizontalno skrolabilan red (filteri na vrhu feed-a i listi). */
export function ChoiceChips<T extends string>({ options, value, onChange, ariaLabel, className }: ChoiceChipsProps<T>) {
  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cn("-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0", className)}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-10 shrink-0 rounded-full border-2 px-4 text-sm font-semibold transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]",
              active
                ? "border-[var(--night)] bg-[var(--night)] text-[var(--cream)]"
                : "border-[var(--night)] bg-transparent text-[var(--night)] hover:bg-[var(--night)]/8",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
