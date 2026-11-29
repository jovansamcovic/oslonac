"use client";

import { SearchX } from "lucide-react";
import { useTranslations } from "next-intl";

import { ShareVoucher } from "@/src/4-features/share-voucher";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { useVouchers, VoucherTicket } from "@/src/5-entities/voucher";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";
import { buttonBase, buttonSizes, buttonVariants, EmptyState } from "@/src/6-shared/ui";

type GiftVoucherViewProps = { code: string | null; psychologists: Psychologist[] };

export function GiftVoucherView({ code, psychologists }: GiftVoucherViewProps) {
  const t = useTranslations("Voucher");
  const { find } = useVouchers();
  const voucher = find(code);
  const psychologist = voucher ? psychologists.find((item) => item.slug === voucher.psychologistSlug) : undefined;

  if (!voucher || !psychologist) {
    return (
      <EmptyState
        icon={<SearchX />}
        title={t("notFoundTitle")}
        description={t("notFoundText")}
        action={<Link href="/pokloni-seansu" className={cn(buttonBase, buttonSizes.md, buttonVariants.primary)}>{t("start")}</Link>}
      />
    );
  }

  if (voucher.status !== "paid") {
    return (
      <EmptyState
        icon={<SearchX />}
        title={t("awaitingTitle")}
        description={t("awaitingText")}
        action={
          <Link href={{ pathname: "/pokloni-seansu/uplata", query: { kod: voucher.code } }} className={cn(buttonBase, buttonSizes.md, buttonVariants.primary)}>
            {t("toPayment")}
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-[32px] bg-[var(--night)] px-4 py-6 sm:px-8 print:bg-transparent print:p-0">
        <VoucherTicket voucher={voucher} psychologist={psychologist} />
      </div>
      <ShareVoucher code={voucher.code} psychologistName={psychologist.name} />
    </div>
  );
}
