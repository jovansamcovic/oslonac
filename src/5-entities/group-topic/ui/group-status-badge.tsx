import { useTranslations } from "next-intl";

import { Badge } from "@/src/6-shared/ui";

import type { GroupTopicStatus } from "../model/types";

const TONE: Record<GroupTopicStatus, "neutral" | "clay" | "sage"> = {
  gathering: "neutral",
  forming: "clay",
  scheduled: "sage",
};

export function GroupStatusBadge({ status }: { status: GroupTopicStatus }) {
  const t = useTranslations("GroupTopic.status");
  return <Badge tone={TONE[status]}>{t(status)}</Badge>;
}
