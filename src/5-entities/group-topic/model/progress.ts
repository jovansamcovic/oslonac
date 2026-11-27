import type { GroupTopic } from "./types";

export const getGroupProgress = (topic: GroupTopic) =>
  Math.min(100, Math.round((topic.interested / topic.threshold) * 100));

export const isGroupReady = (topic: GroupTopic) => topic.interested >= topic.threshold;

export const getGroupTopicText = (topic: GroupTopic, locale: string) => {
  const key = locale === "en" ? "en" : "sr";
  return { title: topic.title[key], description: topic.description[key] };
};
