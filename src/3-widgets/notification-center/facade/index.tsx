"use client";

import { CheckCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { ConfirmAttendance } from "@/src/4-features/confirm-attendance";
import { type AppNotification, NotificationItem } from "@/src/5-entities/notification";
import { DEMO_OFFER_DELAY_MS, useRequestOffers } from "@/src/5-entities/offer";
import type { Psychologist } from "@/src/5-entities/psychologist";
import { useActiveRequest } from "@/src/5-entities/session-request";
import { useVouchers } from "@/src/5-entities/voucher";
import { useNow, useStoredValue } from "@/src/6-shared/hooks";
import { formatRelative } from "@/src/6-shared/lib";
import { Button } from "@/src/6-shared/ui";

type Resolved = {
  id: string;
  kind: AppNotification["kind"];
  createdAt: string;
  title: string;
  body: string;
  actorSlug?: string;
  href?: string;
  actionLabel?: string;
  needsAttendance?: boolean;
};

type NotificationCenterProps = { notifications: AppNotification[]; psychologists: Psychologist[] };

const DAY = 86_400_000;

/** Obaveštenja: statična (mock) + ona koja nastaju iz korisnikovih radnji (zahtev, predlozi, vaučeri). */
export function NotificationCenter({ notifications, psychologists }: NotificationCenterProps) {
  const t = useTranslations("Notifications");
  const locale = useLocale() as "sr" | "en";
  const bySlug = new Map(psychologists.map((item) => [item.slug, item]));

  const { request } = useActiveRequest();
  const { offers } = useRequestOffers(request);
  const { vouchers } = useVouchers();
  const [readAt, setReadAt] = useStoredValue<string | null>("notifications-read-at", null);
  const now = useNow();

  const dynamic: Resolved[] = [];
  if (request) {
    dynamic.push({ id: `sent-${request.id}`, kind: "request-sent", createdAt: request.createdAt, title: t("sent.title"), body: t("sent.body"), href: "/profil", actionLabel: t("sent.action") });
  }
  if (request && offers.length > 0) {
    const first = bySlug.get(offers[0].psychologistSlug);
    dynamic.push({
      id: `offers-${offers[0].requestId}`,
      kind: "offer",
      createdAt: new Date(new Date(request.createdAt).getTime() + DEMO_OFFER_DELAY_MS).toISOString(),
      title: first?.name ?? "",
      body: t("offer.body", { count: offers.length }),
      actorSlug: first?.slug,
      href: "/profil",
      actionLabel: t("offer.action"),
    });
  }
  vouchers
    .filter((voucher) => voucher.status === "paid")
    .forEach((voucher) =>
      dynamic.push({
        id: `voucher-${voucher.code}`,
        kind: "voucher",
        createdAt: voucher.createdAt,
        title: t("voucher.title"),
        body: t("voucher.body", { name: bySlug.get(voucher.psychologistSlug)?.name ?? "" }),
        href: `/pokloni-seansu/vaucer?kod=${voucher.code}`,
        actionLabel: t("voucher.action"),
      }),
    );

  const fromMock: Resolved[] = notifications.map((item) => ({
    id: item.id,
    kind: item.kind,
    createdAt: item.createdAt,
    title: item.title[locale],
    body: item.body[locale],
    actorSlug: item.actorSlug,
    href: item.href,
    actionLabel: item.action?.[locale],
    needsAttendance: item.needsAttendance,
  }));

  const all = [...dynamic, ...fromMock].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const isUnread = (item: Resolved) => !readAt || item.createdAt > readAt;
  const recentCutoff = now ? now.getTime() - DAY : 0;
  const groups = [
    { key: "new", items: all.filter((item) => new Date(item.createdAt).getTime() >= recentCutoff) },
    { key: "earlier", items: all.filter((item) => new Date(item.createdAt).getTime() < recentCutoff) },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end px-5 sm:px-0">
        <Button variant="ghost" onClick={() => setReadAt(new Date().toISOString())} leftIcon={<CheckCheck className="size-4" aria-hidden="true" />}>
          {t("markAll")}
        </Button>
      </div>
      {groups.map((group) => (
        <section key={group.key} aria-labelledby={`notif-${group.key}`} className="flex flex-col">
          <h2 id={`notif-${group.key}`} className="px-5 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--teal)]/60 sm:px-0">
            {t(`groups.${group.key}`)}
          </h2>
          <ul className="flex flex-col">
            {group.items.map((item) => (
              <NotificationItem
                key={item.id}
                kind={item.kind}
                title={item.title}
                body={item.body}
                timeLabel={now ? formatRelative(item.createdAt, locale, now) : ""}
                actor={item.actorSlug ? bySlug.get(item.actorSlug) : undefined}
                unread={isUnread(item)}
                href={item.href}
                actionLabel={item.actionLabel}
                actions={item.needsAttendance ? <ConfirmAttendance bookingId={item.id} /> : undefined}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
