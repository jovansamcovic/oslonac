import { useLocale, useTranslations } from "next-intl";

import { getPsychologistContent, type Psychologist, VerifiedBadge } from "@/src/5-entities/psychologist";
import { CITY, SITE_NAME } from "@/src/6-shared/config";
import { useFormatDate } from "@/src/6-shared/lib";
import { Avatar } from "@/src/6-shared/ui";

import type { Voucher } from "../model/types";
import { Barcode } from "./barcode";

type VoucherTicketProps = { voucher: Voucher; psychologist: Psychologist };

const Label = ({ children }: { children: string }) => (
  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A6A4F]">{children}</p>
);

/** Vaučer dizajniran kao papirna karta: gornji deo sa podacima, perforacija, odrezak sa šifrom. */
export function VoucherTicket({ voucher, psychologist }: VoucherTicketProps) {
  const t = useTranslations("Voucher");
  const tFormat = useTranslations("Psychologist.format");
  const locale = useLocale();
  const formatDate = useFormatDate();
  const content = getPsychologistContent(psychologist, locale);
  const firstName = psychologist.name.split(" ")[0];

  return (
    <article
      aria-label={t("ariaLabel", { name: psychologist.name })}
      className="relative mx-auto flex w-full max-w-[420px] flex-col rounded-2xl bg-[#FFFDF6] text-[#2A2418] shadow-[0_1px_0_rgba(42,36,24,0.06),0_14px_32px_-12px_rgba(42,36,24,0.25)] print:shadow-none"
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A6A4F]">
          <span>{SITE_NAME} · {CITY}</span>
          <span>{t("kicker")}</span>
        </div>
        <h2 className="font-display text-[34px] leading-[1.05] text-[var(--teal)]">{t("title", { count: voucher.sessions })}</h2>
        {voucher.dedication && (
          <p className="rounded-lg bg-[#F6F0E2] px-3 py-2.5 text-sm italic leading-snug text-[#5A4C33]">„{voucher.dedication}“</p>
        )}

        <div className="flex items-center gap-3 pt-1">
          <Avatar name={psychologist.name} color={psychologist.color} />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-base font-bold">
              {psychologist.name}
              {psychologist.verified && <VerifiedBadge />}
            </p>
            <p className="text-sm text-[#6B5D44]">{content.title}</p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
          <div>
            <dt><Label>{t("address")}</Label></dt>
            <dd className="text-sm font-semibold leading-snug">{psychologist.address ?? t("onlineOnly")}</dd>
          </div>
          <div>
            <dt><Label>{t("phone")}</Label></dt>
            <dd className="text-sm font-semibold">
              <a href={`tel:${psychologist.phone.replace(/[^+\d]/g, "")}`} className="text-[var(--sage-deep)] underline-offset-2 hover:underline">
                {psychologist.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt><Label>{t("duration")}</Label></dt>
            <dd className="text-sm font-semibold">{t("durationValue", { formats: psychologist.formats.map((format) => tFormat(format)).join(" / ") })}</dd>
          </div>
          <div>
            <dt><Label>{t("validUntil")}</Label></dt>
            <dd className="text-sm font-semibold">{formatDate(voucher.validUntil, { day: "numeric", month: "long", year: "numeric" })}</dd>
          </div>
        </dl>
      </div>

      {/* Perforacija sa polukružnim zarezima */}
      <div aria-hidden="true" className="relative flex h-6 items-center">
        <span className="absolute -left-3 size-6 rounded-full bg-[var(--sand)]" />
        <span className="mx-5 flex-1 border-t-2 border-dashed border-[#D9CFBA]" />
        <span className="absolute -right-3 size-6 rounded-full bg-[var(--sand)]" />
      </div>

      <div className="flex flex-col gap-4 p-6 pt-3">
        <div className="flex items-end justify-between gap-3">
          <div>
            <Label>{t("code")}</Label>
            <p className="font-mono text-2xl font-semibold tracking-wide">{voucher.code}</p>
          </div>
          <p className="font-mono text-xs text-[#7A6A4F]">{t("sessions", { count: voucher.sessions })}</p>
        </div>
        <Barcode code={voucher.code} label={t("barcode")} />
        <div className="flex flex-col gap-2">
          <Label>{t("howTo")}</Label>
          <ol className="flex flex-col gap-1.5 text-[13px] leading-snug">
            <li><b>1.</b> {t("steps.contact", { name: firstName })}</li>
            <li><b>2.</b> {t("steps.code")}</li>
            <li><b>3.</b> {t("steps.book")}</li>
          </ol>
        </div>
      </div>
    </article>
  );
}
