import {
  getPsychologists,
  getTopicMatchScore,
  type Psychologist,
  type SessionFormat,
} from "@/src/5-entities/psychologist";
import type { DayPart, SessionRequest, Weekday } from "@/src/5-entities/session-request";
import { createId } from "@/src/6-shared/lib";

import type { Offer, TimeSlot } from "../model/types";

const HOURS: Record<DayPart, number[]> = {
  morning: [9, 10, 11],
  afternoon: [13, 15, 16],
  evening: [18, 19, 20],
};

const WEEKDAY_INDEX: Record<Weekday, number> = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };

const MESSAGES = [
  {
    sr: "Zdravo! Pročitao/la sam tvoj zahtev i rado bih razgovarao/la. Izaberi termin koji ti odgovara.",
    en: "Hi! I read your request and I'd be glad to talk. Pick whichever slot works for you.",
  },
  {
    sr: "Hvala što si se javio/la — to je već prvi korak. Imam slobodne termine u narednim danima.",
    en: "Thanks for reaching out — that's already the first step. I have free slots in the coming days.",
  },
  {
    sr: "Tema koju si naveo/la mi je bliska. Ako ti nijedan termin ne odgovara, napiši mi pa ćemo naći drugi.",
    en: "The topic you mentioned is close to my work. If none of the slots fit, let me know and we'll find another.",
  },
];

/** Sledećih N datuma (od sutra) koji padaju na izabrane dane u nedelji. */
function nextMatchingDates(weekdays: Weekday[], count: number) {
  const wanted = new Set(weekdays.map((day) => WEEKDAY_INDEX[day]));
  const dates: Date[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  for (let i = 1; i <= 21 && dates.length < count; i += 1) {
    const date = new Date(cursor);
    date.setDate(cursor.getDate() + i);
    if (wanted.has(date.getDay())) dates.push(date);
  }
  return dates;
}

function pickFormat(psychologist: Psychologist, preferred: SessionRequest["format"]): SessionFormat {
  if (preferred !== "any" && psychologist.formats.includes(preferred)) return preferred;
  return psychologist.formats[0];
}

function buildSlots(psychologist: Psychologist, request: SessionRequest, seed: number): TimeSlot[] {
  const dates = nextMatchingDates(request.weekdays, 3);

  return dates.slice(0, 2 + (seed % 2)).map((date, index) => {
    const part = request.dayParts[(seed + index) % request.dayParts.length];
    const hours = HOURS[part];
    const start = new Date(date);
    start.setHours(hours[(seed + index) % hours.length], 0, 0, 0);

    return {
      id: createId("slot"),
      start: start.toISOString(),
      durationMinutes: 50,
      format: pickFormat(psychologist, request.format),
    };
  });
}

/**
 * Simulira backend: psiholozi čije se teme poklapaju "prihvataju" zahtev.
 * Kada BE bude gotov, ovo zamenjuje: GET /requests/:id/offers (ili websocket).
 */
export function generateMockOffers(request: SessionRequest): Offer[] {
  return getPsychologists()
    .filter((psychologist) => request.format === "any" || psychologist.formats.includes(request.format))
    .map((psychologist) => ({ psychologist, score: getTopicMatchScore(psychologist, request.topics) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ psychologist, score }, index) => ({
      id: createId("offer"),
      requestId: request.id,
      psychologistSlug: psychologist.slug,
      slots: buildSlots(psychologist, request, index + psychologist.name.length),
      message: MESSAGES[index % MESSAGES.length],
      matchScore: score,
    }));
}
