import type { ReactNode } from "react";

import { cn } from "@/src/6-shared/lib";

type BadgeTone = "neutral" | "sage" | "clay" | "sky";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-[var(--sand)] text-[var(--teal)]",
  sage: "bg-[var(--sage-soft)] text-[var(--sage-deep)]",
  clay: "bg-[var(--clay-soft)] text-[var(--clay-deep)]",
  sky: "bg-[var(--sky)] text-[var(--teal)]",
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
  className?: string;
};

export function Badge({ children, tone = "neutral", icon, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
