"use client";

import { useState } from "react";
import { Printer, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/src/6-shared/ui";

/** Deljenje vaučera (Web Share API ili kopiranje teksta) i štampa / čuvanje kao PDF. */
export function ShareVoucher({ code, psychologistName }: { code: string; psychologistName: string }) {
  const t = useTranslations("ShareVoucher");
  const [copied, setCopied] = useState(false);
  const text = t("message", { name: psychologistName, code });

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: t("title"), text });
        return;
      } catch {
        // korisnik je zatvorio meni — ništa
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // bez clipboard-a: šifra je i dalje vidljiva na karti
    }
  };

  return (
    <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 print:hidden">
      <Button size="lg" onClick={share} leftIcon={<Share2 className="size-5" aria-hidden="true" />}>{copied ? t("copied") : t("share")}</Button>
      <Button size="lg" variant="secondary" onClick={() => window.print()} leftIcon={<Printer className="size-5" aria-hidden="true" />}>{t("print")}</Button>
    </div>
  );
}
