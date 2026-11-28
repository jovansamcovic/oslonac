import type { Locale } from "@/src/5-entities/topic";

type Localized = Record<Locale, string>;

export type NotificationKind = "request-sent" | "offer" | "attendance" | "voucher" | "event" | "group" | "post" | "booking";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  createdAt: string;
  /** Psiholog na koga se odnosi (avatar) */
  actorSlug?: string;
  title: Localized;
  body: Localized;
  /** Gde vodi glavna akcija */
  href?: string;
  /** Labela glavne akcije (ako postoji) */
  action?: Localized;
  /** Traži potvrdu dolaska (Dolazim / Ne mogu) */
  needsAttendance?: boolean;
};
