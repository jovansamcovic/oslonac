"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

import { useLockBody } from "@/src/6-shared/hooks";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  icon?: ReactNode;
  children: ReactNode;
};

/** Mobilni bottom sheet (na md+ se centrira kao dijalog). */
export function Sheet({ open, onClose, title, closeLabel, icon, children }: SheetProps) {
  useLockBody(open, onClose);


  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[var(--teal-deep)]/50 backdrop-blur-[2px] animate-fade-in"
      />
      <div className="relative flex max-h-[90dvh] w-full max-w-[560px] flex-col rounded-t-[28px] bg-[var(--cream)] pb-[env(safe-area-inset-bottom)] shadow-2xl animate-sheet-up md:rounded-[28px]">
        <div aria-hidden="true" className="flex justify-center pt-3 md:hidden">
          <span className="h-1 w-12 rounded-full bg-[var(--teal)]/15" />
        </div>
        <div className="flex items-center justify-between gap-3 px-6 pb-3 pt-4">
          <div className="flex min-w-0 items-center gap-3">
            {icon}
            <h2 className="font-display text-xl text-[var(--teal)]">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="grid size-9 place-items-center rounded-full text-[var(--teal)]/60 transition-colors hover:bg-[var(--sand)] hover:text-[var(--teal)]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 pb-7 pt-2">{children}</div>
      </div>
    </div>
  );
}
