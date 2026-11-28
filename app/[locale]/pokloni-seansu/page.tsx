import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { GiftSessionPage } from "@/src/2-pages/gift-session";
import { getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string }>;
type SearchParams = Promise<{ psiholog?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GiftSessionPage" });
  return { title: t("title"), description: t("text") };
}

export default async function Page({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { locale } = await params;
  const { psiholog } = await searchParams;
  setRequestLocale(locale);
  // ?psiholog=milica-jankovic — dolazi sa profila psihologa
  return <GiftSessionPage psychologists={getPsychologists()} initialSlug={psiholog} />;
}
