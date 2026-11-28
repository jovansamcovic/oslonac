import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { GiftVoucherPage } from "@/src/2-pages/gift-voucher";
import { getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string }>;
type SearchParams = Promise<{ kod?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GiftVoucherPage" });
  return { title: t("title"), robots: { index: false } };
}

export default async function Page({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { locale } = await params;
  const { kod } = await searchParams;
  setRequestLocale(locale);
  return <GiftVoucherPage code={kod ?? null} psychologists={getPsychologists()} />;
}
