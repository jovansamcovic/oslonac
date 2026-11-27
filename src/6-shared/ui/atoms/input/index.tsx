import type { InputHTMLAttributes } from "react";

import { cn } from "@/src/6-shared/lib";

export const fieldBase =
  "w-full rounded-2xl border border-[var(--line)] bg-white px-4 text-[15px] text-[var(--teal)] " +
  "placeholder:text-[var(--teal)]/40 transition-colors " +
  "focus:border-[var(--sage-deep)] focus:outline-none focus:ring-4 focus:ring-[var(--sage)]/25";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBase, "h-12", className)} {...props} />;
}
