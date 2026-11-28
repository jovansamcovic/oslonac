import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SchedulePage } from "@/src/2-pages/schedule";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SchedulePage" });
  return { title: t("title"), description: t("text") };
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SchedulePage />;
}
