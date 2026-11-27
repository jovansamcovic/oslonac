"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

import { useLockBody } from "@/src/6-shared/hooks";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
};

/** Desktop dijalog — centriran, širi od sheet-a. */
export function Dialog({ open, onClose, title, closeLabel, children }: DialogProps) {
  useLockBody(open, onClose);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-6" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[var(--teal-deep)]/45 backdrop-blur-[2px] animate-fade-in"
      />
      <div className="relative flex max-h-[85dvh] w-full max-w-[640px] flex-col rounded-[32px] bg-[var(--cream)] shadow-2xl animate-pop-in">
        <div className="flex items-center justify-between gap-3 px-8 pb-2 pt-7">
          <h2 className="font-display text-2xl text-[var(--teal)]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="grid size-10 place-items-center rounded-full text-[var(--teal)]/60 transition-colors hover:bg-[var(--sand)] hover:text-[var(--teal)]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto px-8 pb-8 pt-3">{children}</div>
      </div>
    </div>
  );
}
