"use client";

import { Check, HandHeart } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/src/6-shared/ui";

type JoinGroupTopicProps = {
  joined: boolean;
  onToggle: () => void;
};

export function JoinGroupTopic({ joined, onToggle }: JoinGroupTopicProps) {
  const t = useTranslations("JoinGroupTopic");

  return (
    <Button
      variant={joined ? "secondary" : "primary"}
      fullWidth
      onClick={onToggle}
      aria-pressed={joined}
      leftIcon={joined ? <Check className="size-4" aria-hidden="true" /> : <HandHeart className="size-4" aria-hidden="true" />}
    >
      {joined ? t("joined") : t("join")}
    </Button>
  );
}
