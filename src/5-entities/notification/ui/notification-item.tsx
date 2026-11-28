import type { ReactNode } from "react";
import { Bell, CheckCircle2, Gift } from "lucide-react";

import type { Psychologist } from "@/src/5-entities/psychologist";
import { Link } from "@/src/i18n/navigation";
import { cn } from "@/src/6-shared/lib";
import { Avatar } from "@/src/6-shared/ui";

import type { NotificationKind } from "../model/types";

type NotificationItemProps = {
  kind: NotificationKind;
  title: string;
  body: string;
  timeLabel: string;
  actor?: Psychologist;
  unread?: boolean;
  href?: string;
  actionLabel?: string;
  /** Dodatne akcije iz features sloja (npr. Dolazim / Ne mogu) */
  actions?: ReactNode;
};

const ICONS: Partial<Record<NotificationKind, typeof Bell>> = { "request-sent": CheckCircle2, voucher: Gift };

export function NotificationItem({ kind, title, body, timeLabel, actor, unread, href, actionLabel, actions }: NotificationItemProps) {
  const Icon = ICONS[kind] ?? Bell;

  return (
    <li className={cn("flex gap-3 px-5 py-4 sm:rounded-2xl", unread && "bg-[var(--sage-soft)]/60")}>
      {actor ? (
        <Avatar name={actor.name} color={actor.color} size="md" />
      ) : (
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--sage-soft)] text-[var(--sage-deep)]">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-[15px] leading-snug text-[var(--teal)]">
          <span className="font-semibold">{title}</span> {body}
        </p>
        <p className="text-xs text-[var(--teal)]/60" suppressHydrationWarning>{timeLabel}</p>
        {(actions || (href && actionLabel)) && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {href && actionLabel && (
              <Link
                href={href}
                className="inline-flex h-11 items-center rounded-full bg-[var(--teal)] px-5 text-sm font-medium text-[var(--cream)] hover:bg-[var(--teal-deep)]"
              >
                {actionLabel}
              </Link>
            )}
            {actions}
          </div>
        )}
      </div>
      {unread && <span className="mt-2 size-2.5 shrink-0 rounded-full bg-[var(--clay)]" aria-hidden="true" />}
    </li>
  );
}
