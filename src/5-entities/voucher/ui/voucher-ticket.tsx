import { useLocale, useTranslations } from "next-intl";

import { getPsychologistContent, type Psychologist, VerifiedBadge } from "@/src/5-entities/psychologist";
import { SITE_NAME } from "@/src/6-shared/config";
import { useFormatDate } from "@/src/6-shared/lib";
import { LogoMark } from "@/src/6-shared/ui";

import type { Voucher } from "../model/types";
import { Barcode } from "./barcode";

type VoucherTicketProps = { voucher: Voucher; psychologist: Psychologist };

const Label = ({ children }: { children: string }) => (
  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--night)]/70">{children}</p>
);

/**
 * Vaučer kao papirna karta u obliku LUKA: gornji deo sa porukom i podacima, perforacija, odrezak sa šifrom.
 * Stoji na tamnoj (Noć) podlozi — zarezi perforacije su iste boje kao podloga.
 */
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
      className="relative mx-auto flex w-full max-w-[420px] flex-col rounded-[50%_50%_18px_18px/110px_110px_18px_18px] bg-[var(--cream)] text-[var(--night)] print:border-2 print:border-[var(--night)]"
    >
      <div className="flex flex-col items-center gap-3 px-6 pb-4 pt-8 text-center">
        <LogoMark className="h-12 w-[53px]" />
        <p className="text-[11px] font-bold uppercase tracking-[0.18em]">{SITE_NAME} · {t("kicker")}</p>
        <h2 className="font-display text-[clamp(2rem,9vw,2.5rem)] leading-[0.92]">{t("headline")}</h2>
        {voucher.dedication && <p className="max-w-[280px] text-sm italic leading-snug">„{voucher.dedication}“</p>}
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 px-6 pb-5">
        <div className="col-span-2 flex items-center gap-2">
          <div className="min-w-0">
            <dt><Label>{t("with")}</Label></dt>
            <dd className="flex flex-wrap items-center gap-1.5 text-[15px] font-bold">
              {psychologist.name}
              {psychologist.verified && <VerifiedBadge />}
            </dd>
            <dd className="text-xs">{content.title}</dd>
          </div>
        </div>
        <div className="min-w-0">
          <dt><Label>{t("address")}</Label></dt>
          <dd className="break-words text-sm font-semibold leading-snug">{psychologist.address ?? t("onlineOnly")}</dd>
        </div>
        <div className="min-w-0">
          <dt><Label>{t("phone")}</Label></dt>
          <dd className="text-sm font-semibold">
            <a href={`tel:${psychologist.phone.replace(/[^+\d]/g, "")}`} className="underline underline-offset-2">
              {psychologist.phone}
            </a>
          </dd>
        </div>
        <div className="min-w-0">
          <dt><Label>{t("duration")}</Label></dt>
          <dd className="text-sm font-semibold">{t("durationValue", { formats: psychologist.formats.map((format) => tFormat(format)).join(" / ") })}</dd>
        </div>
        <div className="min-w-0">
          <dt><Label>{t("validUntil")}</Label></dt>
          <dd className="text-sm font-semibold">{formatDate(voucher.validUntil, { day: "numeric", month: "long", year: "numeric" })}</dd>
        </div>
      </dl>

      {/* Perforacija sa polukružnim zarezima u boji podloge */}
      <div aria-hidden="true" className="relative flex h-6 items-center">
        <span className="absolute -left-3 size-6 rounded-full bg-[var(--night)] print:bg-white" />
        <span className="mx-5 flex-1 border-t-2 border-dashed border-[var(--night)]/35" />
        <span className="absolute -right-3 size-6 rounded-full bg-[var(--night)] print:bg-white" />
      </div>

      <div className="flex flex-col gap-3 px-6 pb-6 pt-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0">
            <Label>{t("code")}</Label>
            <p className="font-display text-[26px] leading-tight tracking-[0.01em]">{voucher.code}</p>
          </div>
          <span className="stamp">{t("sessions", { count: voucher.sessions })}</span>
        </div>
        <Barcode code={voucher.code} label={t("barcode")} />
        <div className="flex flex-col gap-1.5">
          <Label>{t("howTo")}</Label>
          <ol className="flex flex-col gap-1 text-[13px] leading-snug">
            <li><b>1.</b> {t("steps.contact", { name: firstName })}</li>
            <li><b>2.</b> {t("steps.code")}</li>
            <li><b>3.</b> {t("steps.book")}</li>
          </ol>
        </div>
      </div>
    </article>
  );
}
