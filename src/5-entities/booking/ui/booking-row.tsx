import { CalendarCheck2, MapPin, Video } from "lucide-react";
import { useTranslations } from "next-intl";

import { type Psychologist, PsychologistMini } from "@/src/5-entities/psychologist";
import { useFormatDate } from "@/src/6-shared/lib";
import { InfoRow } from "@/src/6-shared/ui";

import type { Booking } from "../model/types";

export function BookingRow({ booking, psychologist }: { booking: Booking; psychologist: Psychologist }) {
  const t = useTranslations("Booking");
  const tFormat = useTranslations("Psychologist.format");
  const formatDate = useFormatDate();

  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-[var(--line)] bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <PsychologistMini psychologist={psychologist} />
        <span className={booking.paid ? "rounded-full bg-[var(--clay-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--clay-deep)]" : "rounded-full bg-[var(--sage-soft)] px-2.5 py-1 text-xs font-semibold text-[#33573F]"}>
          {booking.paid ? t("paid") : t("free")}
        </span>
      </div>
      <InfoRow icon={<CalendarCheck2 />}>
        <span className="font-medium capitalize text-[var(--teal)]">
          {formatDate(booking.start, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
        </span>{" "}
        · {booking.durationMinutes} min
      </InfoRow>
      <InfoRow icon={booking.format === "online" ? <Video /> : <MapPin />}>
        {tFormat(booking.format)}
        {booking.format === "in-person" && psychologist.location ? ` · ${psychologist.location}` : ""}
      </InfoRow>
    </div>
  );
}
