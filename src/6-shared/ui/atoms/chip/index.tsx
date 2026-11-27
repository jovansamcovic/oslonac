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
        "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clay)]",
        selected
          ? "border-[var(--teal)] bg-[var(--teal)] text-[var(--cream)]"
          : "border-[var(--line)] bg-white text-[var(--teal)] hover:border-[var(--sage-deep)]",
        className,
      )}
      {...props}
    >
      {selected ? <Check className="size-4" aria-hidden="true" /> : icon}
      {children}
    </button>
  );
}
