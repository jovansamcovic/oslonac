import type { Psychologist, SessionFormat } from "@/src/5-entities/psychologist";

const HOURS = [10, 12, 16, 17, 18, 19];

/**
 * Slobodni termini za plaćenu seansu (deterministički iz slug-a, da server i klijent daju isto).
 * TODO(BE): GET /psychologists/:slug/availability
 */
export function getAvailableSlots(psychologist: Psychologist, from: Date, count = 6) {
  const seed = Array.from(psychologist.slug).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const slots: { start: string; format: SessionFormat }[] = [];
  const day = new Date(from);
  day.setHours(0, 0, 0, 0);

  for (let offset = 1; slots.length < count && offset < 21; offset += 1) {
    if ((offset + seed) % 3 === 0) continue;
    const date = new Date(day);
    date.setDate(day.getDate() + offset);
    if (date.getDay() === 0) continue;
    date.setHours(HOURS[(seed + offset) % HOURS.length], 0, 0, 0);
    slots.push({ start: date.toISOString(), format: psychologist.formats[offset % psychologist.formats.length] });
  }
  return slots;
}
