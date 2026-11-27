"use client";

import { useTranslations } from "next-intl";

import { TOPIC_IDS } from "../model/topics";
import type { TopicId } from "../model/types";

/** Opcije za ChipGroup sa prevedenim labelama. */
export function useTopicOptions() {
  const t = useTranslations("Topics");
  return TOPIC_IDS.map((id) => ({ value: id as TopicId, label: t(id) }));
}
