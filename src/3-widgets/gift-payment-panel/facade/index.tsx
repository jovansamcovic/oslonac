"use client";

import { QrCode, SearchX } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { ConfirmGiftPayment } from "@/src/4-features/confirm-gift-payment";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { getPaymentDetails, useVouchers } from "@/src/5-entities/voucher";
import { Link } from "@/src/i18n/navigation";
import { cn, formatRsd } from "@/src/6-shared/lib";
import { buttonBase, buttonSizes, buttonVariants, CopyField, EmptyState } from "@/src/6-shared/ui";

type GiftPaymentPanelProps = { code: string | null; psychologists: Psychologist[] };

/** Podaci za uplatu poklon-seanse: IPS QR + polja za ručni unos sa kopiranjem. */
export function GiftPaymentPanel({ code, psychologists }: GiftPaymentPanelProps) {
  const t = useTranslations("GiftPayment");
  const locale = useLocale();
  const { find } = useVouchers();
  const voucher = find(code);

  if (!voucher) {
    return (
      <EmptyState
        icon={<SearchX />}
        title={t("notFoundTitle")}
        description={t("notFoundText")}
        action={<Link href="/pokloni-seansu" className={cn(buttonBase, buttonSizes.md, buttonVariants.primary)}>{t("start")}</Link>}
      />
    );
  }

  const psychologist = psychologists.find((item) => item.slug === voucher.psychologistSlug);
  const details = getPaymentDetails(voucher);
  const copy = { copyLabel: t("copy"), copiedLabel: t("copied") };

  return (
    <div className="flex flex-col gap-5">
      <p className="text-[15px] leading-relaxed text-[var(--teal)]/75">
        {t("summary", { count: voucher.sessions, name: psychologist?.name ?? "" })}
      </p>

      <div className="flex items-center gap-4 rounded-3xl border border-[var(--line)] bg-white p-4">
        {/* TODO: pravi NBS IPS QR (K:PR|V:01|C:1|R:račun|N:primalac|I:RSD…|SF:289|S:svrha|RO:poziv na broj) kada bude poznat račun */}
        <div role="img" aria-label={t("qrLabel")} className="grid size-24 shrink-0 place-items-center rounded-2xl border-2 border-dashed border-[var(--teal)]/30 text-[var(--teal)]/60">
          <QrCode className="size-10" aria-hidden="true" />
        </div>
        <div>
          <p className="font-medium text-[var(--teal)]">{t("qrTitle")}</p>
          <p className="mt-1 text-sm leading-snug text-[var(--teal)]/65">{t("qrText")}</p>
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--line)] bg-white px-4">
        <CopyField label={t("fields.recipient")} value={details.recipient} mono={false} {...copy} />
        <CopyField label={t("fields.account")} value={details.account} {...copy} />
        <CopyField label={t("fields.amount")} value={formatRsd(details.amount, locale, 2)} {...copy} />
        <CopyField label={t("fields.model")} value={details.model} {...copy} />
        <CopyField label={t("fields.reference")} value={details.reference} {...copy} />
        <CopyField label={t("fields.purpose")} value={details.purpose} mono={false} {...copy} />
      </div>

      <p className="text-xs leading-relaxed text-[var(--teal)]/60">{t("note")}</p>

      {voucher.status === "paid" ? (
        <Link href={{ pathname: "/pokloni-seansu/vaucer", query: { kod: voucher.code } }} className={cn(buttonBase, buttonSizes.lg, buttonVariants.primary)}>
          {t("openVoucher")}
        </Link>
      ) : (
        <ConfirmGiftPayment code={voucher.code} />
      )}
    </div>
  );
}
