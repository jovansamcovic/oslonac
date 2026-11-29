"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { JoinGroupTopic } from "@/src/4-features/join-group-topic";
import { ProposeGroupTopic } from "@/src/4-features/propose-group-topic";
import { type GroupTopic, GroupTopicCard } from "@/src/5-entities/group-topic";
import { SegmentedControl } from "@/src/6-shared/ui";

import { useGroupBoard } from "../hooks/useGroupBoard";

type Filter = "all" | "gathering" | "active";

type GroupTherapyBoardProps = { isMobile: boolean; initialTopics: GroupTopic[] };

export function GroupTherapyBoard({ isMobile, initialTopics }: GroupTherapyBoardProps) {
  const t = useTranslations("GroupBoard");
  const board = useGroupBoard(initialTopics);
  const [filter, setFilter] = useState<Filter>("all");

  const visible = board.topics.filter((topic) => {
    if (filter === "gathering") return topic.status === "gathering";
    if (filter === "active") return topic.status !== "gathering";
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="sm:w-96">
          <SegmentedControl
            ariaLabel={t("filterLabel")}
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: t("filters.all") },
              { value: "gathering", label: t("filters.gathering") },
              { value: "active", label: t("filters.active") },
            ]}
          />
        </div>
        <ProposeGroupTopic isMobile={isMobile} onPropose={board.propose} />
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.map((topic) => (
          <li key={topic.id}>
            <GroupTopicCard
              topic={topic}
              action={<JoinGroupTopic joined={board.joined.has(topic.id)} onToggle={() => board.toggleJoin(topic.id)} />}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
