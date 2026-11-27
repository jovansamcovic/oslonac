import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { PageContainer } from "@/src/6-shared/ui";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <PageContainer size="narrow" className="flex flex-col items-start gap-4 py-24">
      <h1 className="font-display text-4xl text-[var(--teal)]">{t("title")}</h1>
      <p className="text-[var(--teal)]/70">{t("text")}</p>
      <Link href="/" className="text-[var(--sage-deep)] underline-offset-4 hover:underline">{t("home")}</Link>
    </PageContainer>
  );
}
