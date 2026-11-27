import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { RequestSessionPage } from "@/src/2-pages/request-session";
import { isTopicId } from "@/src/5-entities/topic";

type Params = Promise<{ locale: string }>;
type SearchParams = Promise<{ teme?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "RequestSessionPage" });
  return { title: t("title"), description: t("text") };
}

export default async function Page({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { locale } = await params;
  const { teme } = await searchParams;
  setRequestLocale(locale);

  // ?teme=anxiety,stress — dolazi sa profila psihologa
  const initialTopics = (teme ?? "").split(",").filter(isTopicId).slice(0, 3);

  return <RequestSessionPage initialTopics={initialTopics} />;
}
