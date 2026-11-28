"use client";

import { useState } from "react";
import { LifeBuoy } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";
import { Sheet } from "@/src/6-shared/ui";

import { CrisisLines } from "../ui/crisis-lines";

type CrisisHelpProps = {
  /** "button" — malo dugme sa tekstom; "icon" — samo ikonica (header); "banner" — traka sa tekstom */
  variant?: "button" | "icon" | "banner";
  className?: string;
};

/** Oslonac nije hitna služba — ovaj feature je uvek na dohvat ruke. */
export function CrisisHelp({ variant = "button", className }: CrisisHelpProps) {
  const t = useTranslations("CrisisHelp");
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={t("button")}
          className={cn(
            "grid size-11 place-items-center rounded-full text-[var(--clay-deep)] transition-colors hover:bg-[var(--clay-soft)]",
            className,
          )}
        >
          <LifeBuoy className="size-5" aria-hidden="true" />
        </button>
      ) : variant === "button" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className={cn(
            "inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--clay-soft)] px-3 text-xs font-semibold text-[var(--clay-deep)] transition-colors hover:bg-[var(--clay)] hover:text-white",
            className,
          )}
        >
          <LifeBuoy className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">{t("button")}</span>
          <span className="sm:hidden">SOS</span>
        </button>
      ) : (
        <div className={cn("flex flex-col gap-3 rounded-3xl bg-[var(--clay-soft)] p-5 sm:flex-row sm:items-center", className)}>
          <LifeBuoy className="size-6 shrink-0 text-[var(--clay-deep)]" aria-hidden="true" />
          <p className="flex-1 text-sm leading-relaxed text-[var(--teal)]">{t("bannerText")}</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-medium text-[var(--clay-deep)] transition hover:shadow"
          >
            {t("bannerAction")}
          </button>
        </div>
      )}

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={t("title")}
        closeLabel={t("close")}
        icon={<LifeBuoy className="size-5 text-[var(--clay-deep)]" aria-hidden="true" />}
      >
        <p className="mb-4 text-[15px] leading-relaxed text-[var(--teal)]/80">{t("intro")}</p>
        <CrisisLines />
        <p className="mt-4 text-xs leading-relaxed text-[var(--teal)]/55">{t("disclaimer")}</p>
      </Sheet>
    </>
  );
}
