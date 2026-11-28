import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ProfilePage } from "@/src/2-pages/profile";
import { getMockFeed } from "@/src/5-entities/feed-item";
import { getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string }>;

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ProfilePage" });
  return { title: t("title"), robots: { index: false } };
}

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ProfilePage psychologists={getPsychologists()} feed={getMockFeed()} />;
}
