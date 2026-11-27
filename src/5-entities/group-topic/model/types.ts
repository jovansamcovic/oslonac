import type { TopicId } from "@/src/5-entities/topic";

export type GroupTopicStatus = "gathering" | "forming" | "scheduled";

/** Tema koju su korisnici predložili za grupnu seansu. */
export type GroupTopic = {
  id: string;
  title: Record<"sr" | "en", string>;
  description: Record<"sr" | "en", string>;
  category: TopicId;
  /** Broj zainteresovanih */
  interested: number;
  /** Koliko je ljudi potrebno da bi se grupa formirala */
  threshold: number;
  status: GroupTopicStatus;
  /** Psiholog koji je preuzeo grupu (kada je status forming/scheduled) */
  facilitatorSlug?: string;
  /** ISO datum prvog susreta (status scheduled) */
  firstMeeting?: string;
};

export const GROUP_SIZE_THRESHOLD = 6;
