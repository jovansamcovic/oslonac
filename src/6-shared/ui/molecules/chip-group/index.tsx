"use client";

import { Chip } from "@/src/6-shared/ui/atoms";

export type ChipOption<T extends string> = { value: T; label: string };

type ChipGroupProps<T extends string> = {
  options: ChipOption<T>[];
  value: T[];
  onChange: (value: T[]) => void;
  ariaLabel: string;
  /** Maksimalan broj izabranih (podrazumevano bez ograničenja). */
  max?: number;
};

export function ChipGroup<T extends string>({ options, value, onChange, ariaLabel, max }: ChipGroupProps<T>) {
  const toggle = (option: T) => {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
      return;
    }
    if (max && value.length >= max) return;
    onChange([...value, option]);
  };

  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Chip key={option.value} selected={value.includes(option.value)} onClick={() => toggle(option.value)}>
          {option.label}
        </Chip>
      ))}
    </div>
  );
}
