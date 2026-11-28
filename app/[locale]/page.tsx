export const revalidate = 3600; // mock datumi u feed-u su relativni u odnosu na "sada"

import { setRequestLocale } from "next-intl/server";

import { HomePage } from "@/src/2-pages/home";
import { getMockFeed } from "@/src/5-entities/feed-item";
import { getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string }>;

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Kad BE bude gotov: await getFeed() / await getPsychologists()
  return <HomePage feed={getMockFeed()} psychologists={getPsychologists()} />;
}
