import { useMemo, useState } from "react";

import type { GroupTopicProposal } from "@/src/4-features/propose-group-topic";
import { GROUP_SIZE_THRESHOLD, type GroupTopic } from "@/src/5-entities/group-topic";
import { createId } from "@/src/6-shared/lib";

/** Lokalno stanje table dok nema backenda (glasovi i predlozi se gube na refresh). */
export function useGroupBoard(initialTopics: GroupTopic[]) {
  const [created, setCreated] = useState<GroupTopic[]>([]);
  const [joined, setJoined] = useState<Set<string>>(new Set());

  const topics = useMemo(
    () =>
      [...created, ...initialTopics].map((topic) => {
        const interested = topic.interested + (joined.has(topic.id) ? 1 : 0);
        const status = topic.status === "gathering" && interested >= topic.threshold ? "forming" : topic.status;
        return { ...topic, interested, status };
      }),
    [created, initialTopics, joined],
  );

  const toggleJoin = (id: string) =>
    setJoined((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const propose = ({ title, description, category }: GroupTopicProposal) => {
    const id = createId("group");
    setCreated((current) => [
      {
        id,
        title: { sr: title, en: title },
        description: { sr: description, en: description },
        category,
        // Predlagač je prvi zainteresovani — dodaje se kroz `joined`
        interested: 0,
        threshold: GROUP_SIZE_THRESHOLD,
        status: "gathering",
      },
      ...current,
    ]);
    setJoined((current) => new Set(current).add(id));
  };

  return { topics, joined, toggleJoin, propose };
}
