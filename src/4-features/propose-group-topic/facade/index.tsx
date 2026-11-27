"use client";

import { type FormEvent, useState } from "react";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";

import { useTopicOptions, type TopicId } from "@/src/5-entities/topic";
import { Button, FormField, Input, ResponsiveDialog, Textarea } from "@/src/6-shared/ui";
import { cn } from "@/src/6-shared/lib";

export type GroupTopicProposal = { title: string; description: string; category: TopicId };

type ProposeGroupTopicProps = {
  isMobile: boolean;
  onPropose: (proposal: GroupTopicProposal) => void;
};

export function ProposeGroupTopic({ isMobile, onPropose }: ProposeGroupTopicProps) {
  const t = useTranslations("ProposeGroupTopic");
  const topicOptions = useTopicOptions();
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<TopicId>("anxiety");
  const [error, setError] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    if (title.length < 3) {
      setError(true);
      return;
    }
    onPropose({ title, description: String(data.get("description") ?? "").trim(), category });
    setOpen(false);
    setError(false);
  };

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)} leftIcon={<Plus className="size-4" aria-hidden="true" />}>
        {t("open")}
      </Button>

      <ResponsiveDialog isMobile={isMobile} open={open} onClose={() => setOpen(false)} title={t("title")} closeLabel={t("close")}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <p className="text-sm leading-relaxed text-[var(--teal)]/70">{t("intro")}</p>
          <FormField label={t("fields.title")} htmlFor="group-title" error={error ? t("error") : undefined}>
            <Input id="group-title" name="title" maxLength={60} placeholder={t("fields.titlePlaceholder")} />
          </FormField>
          <FormField label={t("fields.description")} htmlFor="group-description" optional={t("optional")}>
            <Textarea id="group-description" name="description" rows={3} maxLength={200} placeholder={t("fields.descriptionPlaceholder")} />
          </FormField>
          <FormField label={t("fields.category")}>
            <div className="flex flex-wrap gap-2">
              {topicOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setCategory(option.value)}
                  aria-pressed={category === option.value}
                  className={cn(
                    "h-9 rounded-full border px-3 text-sm transition-colors",
                    category === option.value
                      ? "border-[var(--teal)] bg-[var(--teal)] text-[var(--cream)]"
                      : "border-[var(--line)] bg-white text-[var(--teal)]",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </FormField>
          <Button type="submit" fullWidth size="lg">{t("submit")}</Button>
        </form>
      </ResponsiveDialog>
    </>
  );
}
