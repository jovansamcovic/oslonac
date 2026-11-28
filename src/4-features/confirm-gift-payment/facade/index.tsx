"use client";

import { useTranslations } from "next-intl";

import { useVouchers } from "@/src/5-entities/voucher";
import { Link, useRouter } from "@/src/i18n/navigation";
import { buttonBase, buttonSizes, buttonVariants, Button } from "@/src/6-shared/ui";
import { cn } from "@/src/6-shared/lib";

/**
 * Demo: „Uplatio/la sam“ odmah izdaje vaučer.
 * TODO(BE): vaučer postaje aktivan tek kada banka potvrdi uplatu (IPS / izvod), a korisnik dobija push.
 */
export function ConfirmGiftPayment({ code }: { code: string }) {
  const t = useTranslations("GiftPayment");
  const router = useRouter();
  const { markPaid } = useVouchers();

  return (
    <div className="flex flex-col gap-2">
      <Button
        size="lg"
        fullWidth
        onClick={() => {
          markPaid(code);
          router.push({ pathname: "/pokloni-seansu/vaucer", query: { kod: code } });
        }}
      >
        {t("paid")}
      </Button>
      <Link href="/profil" className={cn(buttonBase, buttonSizes.md, buttonVariants.ghost)}>{t("later")}</Link>
    </div>
  );
}
