import { CalendarCheck2, MapPin, Video } from "lucide-react";
import { useTranslations } from "next-intl";

import type { Offer, TimeSlot } from "@/src/5-entities/offer";
import { getPsychologistBySlug, PsychologistMini } from "@/src/5-entities/psychologist";
import { Button, InfoRow } from "@/src/6-shared/ui";
import { useFormatDate } from "@/src/6-shared/lib";

type ConfirmationProps = { offer: Offer; slot: TimeSlot; nickname: string; onRestart: () => void };

export function Confirmation({ offer, slot, nickname, onRestart }: ConfirmationProps) {
  const t = useTranslations("RequestFlow.confirmed");
  const tFormat = useTranslations("Psychologist.format");
  const formatDate = useFormatDate();
  const psychologist = getPsychologistBySlug(offer.psychologistSlug);
  if (!psychologist) return null;

  return (
    <div className="flex flex-col gap-6 animate-pop-in">
      <div className="flex flex-col items-center gap-3 rounded-[32px] bg-[var(--sage-soft)] px-6 py-10 text-center">
        <CalendarCheck2 className="size-12 text-[var(--sage-deep)]" aria-hidden="true" />
        <h2 className="font-display text-3xl text-[var(--teal)]">{t("title", { name: nickname })}</h2>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--teal)]/75">{t("text")}</p>
      </div>
      <div className="flex flex-col gap-4 rounded-[28px] border border-[var(--line)] bg-white p-5">
        <PsychologistMini psychologist={psychologist} />
        <div className="flex flex-col gap-2 border-t border-[var(--line)] pt-4">
          <InfoRow icon={<CalendarCheck2 />}>
            <span className="capitalize">
              {formatDate(slot.start, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
            </span>{" "}
            · {slot.durationMinutes} min
          </InfoRow>
          <InfoRow icon={slot.format === "online" ? <Video /> : <MapPin />}>
            {tFormat(slot.format)}
            {slot.format === "in-person" && psychologist.location ? ` · ${psychologist.location}` : ""}
          </InfoRow>
        </div>
      </div>
      <ul className="flex flex-col gap-2 text-sm leading-relaxed text-[var(--teal)]/75">
        <li>• {t("tips.reminder")}</li>
        <li>• {t("tips.cancel")}</li>
        <li>• {t("tips.free")}</li>
      </ul>
      <Button variant="ghost" onClick={onRestart}>{t("restart")}</Button>
    </div>
  );
}
