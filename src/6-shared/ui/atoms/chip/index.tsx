"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Check } from "lucide-react";

import { cn } from "@/src/6-shared/lib";

type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
  selected?: boolean;
  icon?: ReactNode;
};

export function Chip({ selected, icon, className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-medium transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]",
        selected
          ? "border-[var(--night)] bg-[var(--night)] text-[var(--cream)]"
          : "border-[var(--night)]/25 bg-transparent text-[var(--night)] hover:border-[var(--night)]",
        className,
      )}
      {...props}
    >
      {selected ? <Check className="size-4" aria-hidden="true" /> : icon}
      {children}
    </button>
  );
}
