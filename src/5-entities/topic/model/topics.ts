import type { TopicId } from "./types";

/** Redosled kojim se teme prikazuju u filterima i formi. Labele su u messages/*.json pod "Topics". */
export const TOPIC_IDS: TopicId[] = [
  "anxiety",
  "stress",
  "relationships",
  "grief",
  "burnout",
  "studies",
  "family",
  "self-esteem",
  "loneliness",
  "parenting",
];

export const isTopicId = (value: string): value is TopicId => (TOPIC_IDS as string[]).includes(value);
