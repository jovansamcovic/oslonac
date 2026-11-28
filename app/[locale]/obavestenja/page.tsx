import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { NotificationsPage } from "@/src/2-pages/notifications";
import { getMockNotifications } from "@/src/5-entities/notification";
import { getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string }>;

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "NotificationsPage" });
  return { title: t("title"), robots: { index: false } };
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  // Kad BE bude gotov: await getNotifications()
  return <NotificationsPage notifications={getMockNotifications()} psychologists={getPsychologists()} />;
}
