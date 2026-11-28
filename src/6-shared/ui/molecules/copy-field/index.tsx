"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/src/6-shared/lib";

type CopyFieldProps = {
  label: string;
  value: string;
  copyLabel: string;
  copiedLabel: string;
  mono?: boolean;
};

/** Red sa vrednošću i dugmetom za kopiranje (podaci za uplatu, šifre). */
export function CopyField({ label, value, copyLabel, copiedLabel, mono = true }: CopyFieldProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // clipboard nije dostupan (http, stariji browser) — vrednost je i dalje vidljiva
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-center gap-3 border-b border-[var(--line)] py-3 last:border-b-0">
      <div className="min-w-0 flex-1">
        <p className="text-xs text-[var(--teal)]/60">{label}</p>
        <p className={cn("break-words text-[15px] font-semibold text-[var(--teal)]", mono && "font-mono tracking-tight")}>{value}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`${copyLabel}: ${label}`}
        className={cn(
          "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors",
          copied ? "bg-[var(--sage-soft)] text-[var(--sage-deep)]" : "bg-[var(--sand)] text-[var(--teal)] hover:bg-[var(--sand-deep)]",
        )}
      >
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}
