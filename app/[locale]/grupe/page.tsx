import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { GroupTherapyPage } from "@/src/2-pages/group-therapy";
import { getMockGroupTopics } from "@/src/5-entities/group-topic";
import { getDeviceDetector } from "@/src/6-shared/utils";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GroupTherapyPage" });
  return { title: t("title") };
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const device = await getDeviceDetector();

  return <GroupTherapyPage isMobile={device?.isMobile ?? false} topics={getMockGroupTopics()} />;
}
