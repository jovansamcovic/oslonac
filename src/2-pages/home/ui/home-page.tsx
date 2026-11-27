import { useTranslations } from "next-intl";

import { CommunityStats } from "@/src/3-widgets/community-stats";
import { Hero } from "@/src/3-widgets/hero";
import { HowItWorksSteps } from "@/src/4-features/how-it-works";
import { type GroupTopic, GroupTopicCard } from "@/src/5-entities/group-topic";
import { type Psychologist, PsychologistCard } from "@/src/5-entities/psychologist";
import { Link } from "@/src/i18n/navigation";
import { PageContainer, SectionHeading } from "@/src/6-shared/ui";

type HomePageProps = { psychologists: Psychologist[]; groups: GroupTopic[] };

export function HomePage({ psychologists, groups }: HomePageProps) {
  const t = useTranslations("HomePage");

  return (
    <>
      <Hero />
      <CommunityStats />

      <section className="py-16 sm:py-24">
        <PageContainer size="wide" className="flex flex-col gap-8">
          <SectionHeading eyebrow={t("how.eyebrow")} title={t("how.title")} description={t("how.text")} />
          <HowItWorksSteps />
        </PageContainer>
      </section>

      <section className="pb-16">
        <PageContainer size="wide" className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={t("people.eyebrow")} title={t("people.title")} />
            <Link href="/psiholozi" className="text-sm font-medium text-[var(--sage-deep)] hover:underline">{t("people.all")} →</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {psychologists.slice(0, 3).map((psychologist) => (
              <li key={psychologist.slug}><PsychologistCard psychologist={psychologist} /></li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section className="py-16">
        <PageContainer size="wide" className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={t("groups.eyebrow")} title={t("groups.title")} description={t("groups.text")} />
            <Link href="/grupe" className="shrink-0 text-sm font-medium text-[var(--sage-deep)] hover:underline">{t("groups.all")} →</Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {groups.slice(0, 2).map((topic) => (
              <li key={topic.id}><GroupTopicCard topic={topic} /></li>
            ))}
          </ul>
        </PageContainer>
      </section>
    </>
  );
}
