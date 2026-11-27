"use client";

import { ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/src/6-shared/lib";
import { FormField, Input } from "@/src/6-shared/ui";

import type { StepProps } from "./topics-step";

export function ContactStep({ draft, errors, update }: StepProps) {
  const t = useTranslations("RequestForm");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-3 rounded-2xl bg-[var(--sky)] p-4 text-sm leading-relaxed text-[var(--teal)]">
        <ShieldCheck className="size-5 shrink-0 text-[var(--sage-deep)]" aria-hidden="true" />
        <p>{t("privacy")}</p>
      </div>
      <FormField label={t("nickname.label")} htmlFor="nickname" hint={t("nickname.hint")} error={errors.nickname && t(`errors.${errors.nickname}`)}>
        <Input id="nickname" autoComplete="nickname" value={draft.nickname} onChange={(event) => update("nickname", event.target.value)} placeholder={t("nickname.placeholder")} />
      </FormField>
      <FormField label={t("contact.label")} htmlFor="contact" hint={t("contact.hint")} error={errors.contact && t(`errors.${errors.contact}`)}>
        <Input id="contact" value={draft.contact} onChange={(event) => update("contact", event.target.value)} placeholder={t("contact.placeholder")} />
      </FormField>
      <label className={cn("flex cursor-pointer gap-3 rounded-2xl border p-4 text-sm leading-relaxed", errors.consent ? "border-[var(--clay)]" : "border-[var(--line)]")}>
        <input
          type="checkbox"
          checked={draft.consent}
          onChange={(event) => update("consent", event.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-[var(--teal)]"
        />
        <span className="text-[var(--teal)]/80">{t("consent")}</span>
      </label>
      {errors.consent && <p role="alert" className="-mt-4 text-xs text-[var(--clay-deep)]">{t(`errors.${errors.consent}`)}</p>}
    </div>
  );
}
