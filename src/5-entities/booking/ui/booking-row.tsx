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
    <div className="flex flex-col gap-3 rounded-3xl border-2 border-[var(--night)] p-4">
      <span className={booking.paid ? "stamp self-start bg-[var(--lilac)]" : "stamp self-start"}>{booking.paid ? t("paid") : t("free")}</span>
      <PsychologistMini psychologist={psychologist} />
      <InfoRow icon={<CalendarCheck2 />}>
        <span className="font-semibold capitalize text-[var(--night)]">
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
