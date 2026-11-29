"use client";

import { type FormEvent, useState } from "react";
import { useTranslations } from "next-intl";

import type { TopicId } from "@/src/5-entities/topic";
import { useTopicOptions } from "@/src/5-entities/topic";
import { sleep } from "@/src/6-shared/lib";
import { Button, ChipGroup, FormField, Input, Spinner } from "@/src/6-shared/ui";

import { VolunteerSuccess } from "../ui/volunteer-success";

export function VolunteerSignup() {
  const t = useTranslations("VolunteerSignup");
  const topicOptions = useTopicOptions();
  const [topics, setTopics] = useState<TopicId[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fullName = String(data.get("fullName") ?? "").trim();
    const license = String(data.get("license") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (!fullName || !license || !/^\S+@\S+\.\S+$/.test(email)) {
      setError(t("error"));
      return;
    }

    setError(null);
    setStatus("sending");
    // TODO(BE): POST /volunteers — verifikacija licence ide ručno (Društvo psihologa Srbije / Komora).
    await sleep(900);
    setName(fullName.split(" ")[0]);
    setStatus("done");
  };

  if (status === "done") return <VolunteerSuccess name={name} />;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 rounded-[28px] border-2 border-[var(--night)] p-5 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label={t("fields.fullName")} htmlFor="fullName">
          <Input id="fullName" name="fullName" autoComplete="name" />
        </FormField>
        <FormField label={t("fields.email")} htmlFor="email">
          <Input id="email" name="email" type="email" autoComplete="email" />
        </FormField>
      </div>
      <FormField label={t("fields.license")} htmlFor="license" hint={t("fields.licenseHint")}>
        <Input id="license" name="license" />
      </FormField>
      <FormField label={t("fields.slots")} htmlFor="slots">
        <Input id="slots" name="slots" type="number" min={1} max={20} defaultValue={2} className="max-w-32" />
      </FormField>
      <FormField label={t("fields.topics")}>
        <ChipGroup ariaLabel={t("fields.topics")} options={topicOptions} value={topics} onChange={setTopics} />
      </FormField>
      {error && <p role="alert" className="text-sm text-[var(--clay-deep)]">{error}</p>}
      <Button type="submit" size="lg" disabled={status === "sending"}>
        {status === "sending" ? <Spinner label={t("sending")} /> : t("submit")}
      </Button>
    </form>
  );
}
