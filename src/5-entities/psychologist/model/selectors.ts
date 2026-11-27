import type { Locale } from "@/src/5-entities/topic";

import { MOCK_PSYCHOLOGISTS } from "../mock/psychologists";
import type { Psychologist, PsychologistFilters } from "./types";

export const getPsychologists = (): Psychologist[] => MOCK_PSYCHOLOGISTS;

export const getPsychologistBySlug = (slug: string) => MOCK_PSYCHOLOGISTS.find((item) => item.slug === slug);

export const getPsychologistContent = (psychologist: Psychologist, locale: string) =>
  psychologist.content[(locale in psychologist.content ? locale : "sr") as Locale];

export const filterPsychologists = (list: Psychologist[], filters: PsychologistFilters) =>
  list.filter((item) => {
    const topicMatch = filters.topics.length === 0 || filters.topics.some((topic) => item.topics.includes(topic));
    const formatMatch = filters.format === "any" || item.formats.includes(filters.format);
    return topicMatch && formatMatch;
  });

/** Koliko se teme poklapaju — koristi se za rangiranje ponuda. */
export const getTopicMatchScore = (psychologist: Psychologist, topics: string[]) =>
  topics.filter((topic) => (psychologist.topics as string[]).includes(topic)).length;

export const getTotalFreeSlots = (list: Psychologist[] = MOCK_PSYCHOLOGISTS) =>
  list.reduce((sum, item) => sum + item.freeSlotsPerMonth, 0);
