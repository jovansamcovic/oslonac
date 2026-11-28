import type { SessionFormat } from "@/src/5-entities/psychologist";
import type { Locale } from "@/src/5-entities/topic";

export type Localized = Record<Locale, string>;

/**
 * Šta psiholog može da okači na početnu (slično Instagram objavi):
 *  post      — slika + opis (edukativni / promotivni sadržaj)
 *  event     — webinar, predavanje, radionica
 *  group     — poziv na grupnu seansu (besplatnu ili plaćenu)
 *  exercise  — okačen zadatak / vežba sa koracima
 *  reminder  — kratak podsetnik
 */
export type FeedKind = "post" | "event" | "group" | "exercise" | "reminder";

export type CoverTone = "sage" | "navy" | "teal" | "sand" | "lilac" | "clay";

/** Dok nema pravih fotografija, slika objave je tipografska kartica u boji. TODO(BE): `imageUrl` */
export type FeedCover = {
  tone: CoverTone;
  kicker: Localized;
  headline: Localized;
  footnote?: Localized;
  imageUrl?: string;
};

type FeedBase = {
  id: string;
  authorSlug: string;
  publishedAt: string;
  /** Skraćen opis ispod slike */
  captionShort: Localized;
  /** Ceo opis — otvara se na „… više“ */
  caption: Localized;
};

export type FeedPost = FeedBase & { kind: "post"; cover: FeedCover };

export type FeedEvent = FeedBase & {
  kind: "event";
  cover: FeedCover;
  startsAt: string;
  format: SessionFormat;
  place: Localized;
  /** null = besplatno */
  price: number | null;
};

export type FeedGroup = FeedBase & {
  kind: "group";
  cover: FeedCover;
  startsAt: string;
  format: SessionFormat;
  place: Localized;
  price: number | null;
  spotsLeft: number;
  spotsTotal: number;
  meetings: number;
};

export type FeedExercise = FeedBase & { kind: "exercise"; title: Localized; steps: Record<Locale, string[]> };

export type FeedReminder = FeedBase & { kind: "reminder"; title: Localized };

export type FeedItem = FeedPost | FeedEvent | FeedGroup | FeedExercise | FeedReminder;

export type FeedFilter = "all" | "posts" | "events" | "groups" | "exercises";

export const FEED_FILTERS: FeedFilter[] = ["all", "posts", "events", "groups", "exercises"];

export const FILTER_KINDS: Record<Exclude<FeedFilter, "all">, FeedKind[]> = {
  posts: ["post"],
  events: ["event"],
  groups: ["group"],
  exercises: ["exercise", "reminder"],
};
