import { ArrowLeft, ArrowRight, Gift } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { BookPaidSession } from "@/src/4-features/book-paid-session";
import { getPsychologistContent, type Psychologist, RankBadge, RankCard, VerifiedBadge } from "@/src/5-entities/psychologist";
import { TopicBadge } from "@/src/5-entities/topic";
import { Link } from "@/src/i18n/navigation";
import { cn, formatRsd } from "@/src/6-shared/lib";
import { Avatar, buttonBase, buttonSizes, PageContainer } from "@/src/6-shared/ui";

import { ProfileFacts } from "./profile-facts";

export function PsychologistDetailPage({ psychologist }: { psychologist: Psychologist }) {
  const locale = useLocale();
  const t = useTranslations("PsychologistPage");
  const tCard = useTranslations("Psychologist");
  const content = getPsychologistContent(psychologist, locale);
  const firstName = psychologist.name.split(" ")[0];

  return (
    <PageContainer size="narrow" className="flex flex-col gap-8 py-8 sm:py-14">
      <Link href="/psiholozi" className="inline-flex w-fit items-center gap-2 text-sm text-[var(--teal)]/65 hover:text-[var(--teal)]">
        <ArrowLeft className="size-4" aria-hidden="true" /> {t("back")}
      </Link>

      <header className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <div className="relative">
          <Avatar name={psychologist.name} color={psychologist.color} size="lg" />
          <RankBadge freeSessions={psychologist.sessionsHeld} variant="sticker" className="absolute -bottom-1 -right-3" />
        </div>
        <div>
          <h1 className="font-display text-4xl leading-tight text-[var(--teal)]">{psychologist.name}</h1>
          <p className="mt-1 text-[var(--teal)]/65">{content.title}</p>
          {psychologist.verified ? (
            <VerifiedBadge withLabel className="mt-2" />
          ) : (
            <p className="mt-2 text-xs text-[var(--teal)]/60">{tCard("notVerified")}</p>
          )}
          <p className="mt-2 text-sm font-medium text-[var(--sage-deep)]">{tCard("freeSlots", { count: psychologist.freeSlotsPerMonth })}</p>
        </div>
      </header>

      <RankCard freeSessions={psychologist.sessionsHeld} />

      <div className="flex flex-wrap gap-2">
        {psychologist.topics.map((topic) => <TopicBadge key={topic} topic={topic} />)}
      </div>

      <section className="flex flex-col gap-4 text-[17px] leading-relaxed text-[var(--teal)]/85">
        {content.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>

      <ProfileFacts psychologist={psychologist} />

      <section className="rounded-[28px] bg-[var(--sky)] p-6">
        <h2 className="font-display text-xl text-[var(--teal)]">{t("firstSession")}</h2>
        <p className="mt-2 leading-relaxed text-[var(--teal)]/80">{content.firstSession}</p>
      </section>

      <div className="rounded-[28px] bg-[var(--teal)] p-6 text-[var(--cream)]">
        <p className="font-display text-2xl">{t("cta.title")}</p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--cream)]/75">{t("cta.text", { name: firstName })}</p>
        <Link
          href={{ pathname: "/zatrazi-seansu", query: { teme: psychologist.topics.slice(0, 2).join(",") } }}
          className={cn(buttonBase, buttonSizes.md, "mt-5 bg-[var(--cream)] text-[var(--teal)] hover:bg-white")}
        >
          {t("cta.button")} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col gap-3 rounded-[28px] border border-[var(--line)] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-[var(--teal)]">{t("paid.title")}</p>
          <p className="text-sm text-[var(--teal)]/65">{t("paid.text", { price: formatRsd(psychologist.pricePerSession, locale) })}</p>
        </div>
        <BookPaidSession psychologist={psychologist} />
      </div>

      <Link
        href={{ pathname: "/pokloni-seansu", query: { psiholog: psychologist.slug } }}
        className={cn(buttonBase, buttonSizes.lg, "border-[1.5px] border-dashed border-[#E2B57A] bg-[#FFF7EC] text-[#7A3E06] hover:bg-[#FBE3C2]")}
      >
        <Gift className="size-5" aria-hidden="true" /> {t("gift", { name: firstName })}
      </Link>
    </PageContainer>
  );
}
