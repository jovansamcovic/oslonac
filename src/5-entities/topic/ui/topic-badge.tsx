import { useTranslations } from "next-intl";

import { Badge } from "@/src/6-shared/ui";

import type { TopicId } from "../model/types";

export function TopicBadge({ topic }: { topic: TopicId }) {
  const t = useTranslations("Topics");
  return <Badge tone="sage">{t(topic)}</Badge>;
}
