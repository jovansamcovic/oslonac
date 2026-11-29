"use client";

import { Ticket } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/src/4-features/language-switcher";
import { useRegistrations } from "@/src/4-features/register-interest";
import { BookingRow, useBookings } from "@/src/5-entities/booking";
import { type FeedItem, hasSchedule, pickLocale } from "@/src/5-entities/feed-item";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { useActiveRequest } from "@/src/5-entities/session-request";
import { useVouchers } from "@/src/5-entities/voucher";
import { Link } from "@/src/i18n/navigation";
import { formatRsd, useFormatDate } from "@/src/6-shared/lib";
import { Avatar, LogoMark } from "@/src/6-shared/ui";

import { ActiveRequest } from "../ui/active-request";
import { ProfileSection } from "../ui/profile-section";

type UserProfileProps = { psychologists: Psychologist[]; feed: FeedItem[] };

/** Profil korisnika: aktivan zahtev, zakazani termini, poklonjeni vaučeri, prijave, podešavanja. */
export function UserProfile({ psychologists, feed }: UserProfileProps) {
  const t = useTranslations("Profile");
  const locale = useLocale();
  const formatDate = useFormatDate();
  const bySlug = new Map(psychologists.map((item) => [item.slug, item]));

  const { request } = useActiveRequest();
  const { bookings } = useBookings();
  const { vouchers } = useVouchers();
  const { ids: registrationIds } = useRegistrations();
  const registrations = feed.filter((item) => registrationIds.includes(item.id));
  const nickname = request?.nickname || t("guest");

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-4">
        <Avatar name={nickname} tone="var(--lime)" size="lg" />
        <div>
          <p className="font-display text-4xl leading-none text-[var(--night)]">{nickname}</p>
          <p className="mt-1.5 text-sm text-[var(--night)]/80">{t("nicknameHint")}</p>
        </div>
      </header>

      <ProfileSection id="profile-request" title={t("sections.request")}>
        <ActiveRequest />
      </ProfileSection>

      {bookings.length > 0 && (
        <ProfileSection id="profile-bookings" title={t("sections.bookings")}>
          <ul className="flex flex-col gap-3">
            {bookings.map((booking) => {
              const psychologist = bySlug.get(booking.psychologistSlug);
              return psychologist ? <li key={booking.id}><BookingRow booking={booking} psychologist={psychologist} /></li> : null;
            })}
          </ul>
        </ProfileSection>
      )}

      {vouchers.length > 0 && (
        <ProfileSection id="profile-vouchers" title={t("sections.vouchers")}>
          <ul className="flex flex-col gap-2">
            {vouchers.map((voucher) => {
              const psychologist = bySlug.get(voucher.psychologistSlug);
              const paid = voucher.status === "paid";
              return (
                <li key={voucher.code}>
                  <Link
                    href={{ pathname: paid ? "/pokloni-seansu/vaucer" : "/pokloni-seansu/uplata", query: { kod: voucher.code } }}
                    className="flex items-center gap-3 rounded-3xl border-2 border-[var(--night)] p-4 hover:bg-[var(--night)]/5"
                  >
                    <LogoMark className="h-8 w-9" base="var(--lilac)" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-[var(--teal)]">{psychologist?.name}</span>
                      <span className="block font-mono text-xs text-[var(--teal)]/65">{voucher.code} · {formatRsd(voucher.amount, locale)}</span>
                    </span>
                    <span className={paid ? "stamp shrink-0" : "stamp shrink-0 bg-[var(--sand-deep)]"}>
                      {paid ? t("voucherPaid") : t("voucherAwaiting")}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </ProfileSection>
      )}

      {registrations.length > 0 && (
        <ProfileSection id="profile-registrations" title={t("sections.registrations")}>
          <ul className="flex flex-col gap-2">
            {registrations.map((item) => (
              <li key={item.id} className="flex items-center gap-3 rounded-3xl border-2 border-[var(--night)] p-4">
                <span className="shape-arch grid h-11 w-9 shrink-0 place-items-center bg-[var(--lilac)] text-[var(--night)]"><Ticket className="size-4" aria-hidden="true" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-[var(--teal)]">{"cover" in item ? pickLocale(item.cover.headline, locale) : ""}</span>
                  {hasSchedule(item) && (
                    <span className="block text-xs capitalize text-[var(--teal)]/65">
                      {formatDate(item.startsAt, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </ProfileSection>
      )}

      <ProfileSection id="profile-settings" title={t("sections.settings")}>
        <div className="flex items-center justify-between gap-3 rounded-3xl border-2 border-[var(--night)] p-4">
          <span className="text-[15px] text-[var(--teal)]">{t("language")}</span>
          <LanguageSwitcher />
        </div>
        <nav className="flex flex-col divide-y-2 divide-[var(--night)]/10 overflow-hidden rounded-3xl border-2 border-[var(--night)]">
          <Link href="/psiholozi" className="px-4 py-3.5 text-[15px] text-[var(--teal)] hover:bg-[var(--night)]/5">{t("links.psychologists")}</Link>
          <Link href="/grupe" className="px-4 py-3.5 text-[15px] text-[var(--teal)] hover:bg-[var(--night)]/5">{t("links.groups")}</Link>
          <Link href="/volontiraj" className="px-4 py-3.5 text-[15px] text-[var(--teal)] hover:bg-[var(--night)]/5">{t("links.volunteer")}</Link>
        </nav>
      </ProfileSection>

    </div>
  );
}
