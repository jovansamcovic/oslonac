import { useTranslations } from "next-intl";

import { getGroupProgress } from "../model/progress";
import type { GroupTopic } from "../model/types";

export function GroupProgress({ topic }: { topic: GroupTopic }) {
  const t = useTranslations("GroupTopic");
  const percent = getGroupProgress(topic);

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-2 overflow-hidden rounded-full bg-[var(--sand-deep)]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={t("progressLabel")}
      >
        <div className="h-full rounded-full bg-[var(--sage-deep)] transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-xs text-[var(--night)]/80">
        {topic.interested >= topic.threshold
          ? t("interestedFull", { count: topic.interested })
          : t("interested", { count: topic.interested, threshold: topic.threshold })}
      </p>
    </div>
  );
}
