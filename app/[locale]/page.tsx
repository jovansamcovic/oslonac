export const revalidate = 3600; // mock datumi grupa su relativni u odnosu na "sada"

import { setRequestLocale } from "next-intl/server";

import { HomePage } from "@/src/2-pages/home";
import { getMockGroupTopics } from "@/src/5-entities/group-topic";
import { getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string }>;

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Kad BE bude gotov: await getPsychologists() / await getGroupTopics()
  return <HomePage psychologists={getPsychologists()} groups={getMockGroupTopics()} />;
}
