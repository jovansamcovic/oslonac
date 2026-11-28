"use client";

import { Minus, Plus } from "lucide-react";

type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  decreaseLabel: string;
  increaseLabel: string;
};

const buttonClass =
  "grid size-11 place-items-center rounded-xl border border-[var(--line)] bg-white text-[var(--teal)] transition-colors " +
  "hover:border-[var(--sage-deep)] disabled:opacity-40";

export function Stepper({ value, onChange, min = 1, max = 10, decreaseLabel, increaseLabel }: StepperProps) {
  return (
    <div className="flex items-center gap-1">
      <button type="button" className={buttonClass} aria-label={decreaseLabel} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <output aria-live="polite" className="w-10 text-center text-lg font-semibold text-[var(--teal)]">{value}</output>
      <button type="button" className={buttonClass} aria-label={increaseLabel} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
