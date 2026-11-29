import { ArrowLeft, ArrowRight, Gift } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { BookPaidSession } from "@/src/4-features/book-paid-session";
import { getPsychologistContent, type Psychologist, RankBadge, RankCard, VerifiedBadge } from "@/src/5-entities/psychologist";
import { TopicBadge } from "@/src/5-entities/topic";
import { Link } from "@/src/i18n/navigation";
import { cn, formatRsd } from "@/src/6-shared/lib";
import { Avatar, buttonBase, buttonSizes, buttonVariants, PageContainer } from "@/src/6-shared/ui";

import { ProfileFacts } from "./profile-facts";

export function PsychologistDetailPage({ psychologist }: { psychologist: Psychologist }) {
  const locale = useLocale();
  const t = useTranslations("PsychologistPage");
  const tCard = useTranslations("Psychologist");
  const content = getPsychologistContent(psychologist, locale);
  const firstName = psychologist.name.split(" ")[0];

  return (
    <PageContainer size="narrow" className="flex flex-col gap-8 pb-8 sm:py-10">
      <div className="shape-bowl -mx-5 flex flex-col gap-5 bg-[var(--lilac)] px-5 pb-14 pt-5 sm:mx-0 sm:px-8">
        <Link
          href="/psiholozi"
          aria-label={t("back")}
          className="grid size-11 place-items-center rounded-full border-2 border-[var(--night)] text-[var(--night)] hover:bg-[var(--night)] hover:text-[var(--cream)]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Link>
        <header className="flex items-end gap-5">
          <div className="relative shrink-0">
            <Avatar name={psychologist.name} tone="var(--night)" ink="var(--lilac)" size="lg" />
            <RankBadge freeSessions={psychologist.sessionsHeld} variant="sticker" className="absolute -bottom-2 -right-4" />
          </div>
          <div className="min-w-0 pb-1">
            <h1 className="font-display text-[clamp(2rem,9vw,2.75rem)] leading-[0.95] text-[var(--night)]">{psychologist.name}</h1>
            <p className="mt-1.5 text-[15px] text-[var(--night)]">{content.title}</p>
            {psychologist.verified ? (
              <VerifiedBadge withLabel className="mt-2" />
            ) : (
              <p className="mt-2 text-xs text-[var(--night)]/80">{tCard("notVerified")}</p>
            )}
          </div>
        </header>
      </div>

      <RankCard freeSessions={psychologist.sessionsHeld} />
      <p className="-mt-4 text-sm font-semibold text-[var(--night)]">{tCard("freeSlots", { count: psychologist.freeSlotsPerMonth })}</p>

      <div className="flex flex-wrap gap-2">
        {psychologist.topics.map((topic) => <TopicBadge key={topic} topic={topic} />)}
      </div>

      <section className="flex flex-col gap-4 text-[17px] leading-relaxed text-[var(--night)]">
        {content.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>

      <ProfileFacts psychologist={psychologist} />

      <section className="rounded-[28px] border-2 border-[var(--night)] p-6">
        <h2 className="font-display text-xl text-[var(--teal)]">{t("firstSession")}</h2>
        <p className="mt-2 leading-relaxed text-[var(--night)]">{content.firstSession}</p>
      </section>

      <div className="shape-bowl bg-[var(--night)] px-6 pb-14 pt-6 text-[var(--cream)]">
        <p className="font-display text-2xl">{t("cta.title")}</p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--cream)]/90">{t("cta.text", { name: firstName })}</p>
        <Link
          href={{ pathname: "/zatrazi-seansu", query: { teme: psychologist.topics.slice(0, 2).join(",") } }}
          className={cn(buttonBase, buttonSizes.md, buttonVariants.primary, "mt-5")}
        >
          {t("cta.button")} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col gap-3 rounded-[28px] border-2 border-[var(--night)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl text-[var(--night)]">{t("paid.title")}</p>
          <p className="text-sm text-[var(--night)]/80">{t("paid.text", { price: formatRsd(psychologist.pricePerSession, locale) })}</p>
        </div>
        <BookPaidSession psychologist={psychologist} variant="secondary" />
      </div>

      <Link
        href={{ pathname: "/pokloni-seansu", query: { psiholog: psychologist.slug } }}
        className={cn(buttonBase, buttonSizes.lg, buttonVariants.secondary)}
      >
        <Gift className="size-5" aria-hidden="true" /> {t("gift", { name: firstName })}
      </Link>
    </PageContainer>
  );
}
