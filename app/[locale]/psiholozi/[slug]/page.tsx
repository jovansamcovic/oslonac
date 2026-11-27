import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { PsychologistDetailPage } from "@/src/2-pages/psychologist-detail";
import { getPsychologistBySlug, getPsychologistContent, getPsychologists } from "@/src/5-entities/psychologist";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return getPsychologists().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const psychologist = getPsychologistBySlug(slug);
  if (!psychologist) return {};
  const content = getPsychologistContent(psychologist, locale);
  return { title: psychologist.name, description: content.summary };
}

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const psychologist = getPsychologistBySlug(slug);
  if (!psychologist) notFound();

  return <PsychologistDetailPage psychologist={psychologist} />;
}
