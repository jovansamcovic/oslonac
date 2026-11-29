"use client";

import { Bell } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { useStoredValue } from "@/src/6-shared/hooks";

/** Zvonce (krug sa obrisom) i žar tačka kada ima nepročitanih obaveštenja. */
export function NotificationBell({ latest }: { latest: string }) {
  const t = useTranslations("Header");
  const [readAt] = useStoredValue<string | null>("notifications-read-at", null);
  const hasUnread = !readAt || readAt < latest;

  return (
    <Link
      href="/obavestenja"
      aria-label={hasUnread ? t("notificationsUnread") : t("notifications")}
      className="relative grid size-11 place-items-center rounded-full border-2 border-[var(--night)] text-[var(--night)] transition-colors hover:bg-[var(--night)] hover:text-[var(--cream)]"
    >
      <Bell className="size-[18px]" aria-hidden="true" />
      {hasUnread && <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full border-2 border-[var(--cream)] bg-[var(--ember)]" />}
    </Link>
  );
}
