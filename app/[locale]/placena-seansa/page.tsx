import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PaidSessionPage } from "@/src/2-pages/paid-session";
import { getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PaidSessionPage" });
  return { title: t("title"), description: t("text") };
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PaidSessionPage psychologists={getPsychologists()} />;
}
