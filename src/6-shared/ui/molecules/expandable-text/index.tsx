"use client";

import { useState, type ReactNode } from "react";

type ExpandableTextProps = {
  /** Podebljani prefiks (npr. ime autora, kao na Instagramu) */
  lead?: ReactNode;
  short: string;
  full: string;
  moreLabel: string;
  className?: string;
};

/** Skraćen opis sa „… više“ — klik otvara ceo tekst. */
export function ExpandableText({ lead, short, full, moreLabel, className }: ExpandableTextProps) {
  const [open, setOpen] = useState(false);
  const canExpand = full.trim().length > short.trim().length;

  return (
    <p className={className}>
      {lead && <span className="font-semibold">{lead} </span>}
      {open || !canExpand ? full : short}
      {canExpand && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={false}
          className="ml-1 font-semibold text-[var(--night)] underline underline-offset-2"
        >
          … {moreLabel}
        </button>
      )}
    </p>
  );
}
