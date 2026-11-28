import { useTranslations } from "next-intl";

import { NotificationCenter } from "@/src/3-widgets/notification-center";
import type { AppNotification } from "@/src/5-entities/notification";
import type { Psychologist } from "@/src/5-entities/psychologist";

type NotificationsPageProps = { notifications: AppNotification[]; psychologists: Psychologist[] };

export function NotificationsPage({ notifications, psychologists }: NotificationsPageProps) {
  const t = useTranslations("NotificationsPage");
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-2 py-6 sm:px-8 sm:py-12">
      <h1 className="px-5 font-display text-3xl text-[var(--teal)] sm:px-0">{t("title")}</h1>
      <NotificationCenter notifications={notifications} psychologists={psychologists} />
    </div>
  );
}
