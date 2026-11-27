import type { SessionFormat } from "@/src/5-entities/psychologist";
import type { TopicId } from "@/src/5-entities/topic";

export type DayPart = "morning" | "afternoon" | "evening";
export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type SessionRequestStatus = "draft" | "waiting" | "offers" | "confirmed";

/** Ono što osoba šalje. Namerno minimalno — Oslonac ne traži dijagnozu ni JMBG. */
export type SessionRequestDraft = {
  topics: TopicId[];
  /** Kratko, svojim rečima. Vide ga samo psiholozi koji prihvate zahtev. */
  note: string;
  format: SessionFormat | "any";
  dayParts: DayPart[];
  weekdays: Weekday[];
  nickname: string;
  contact: string;
  /** Potvrda da osoba nije u akutnoj krizi + saglasnost za obradu podataka */
  consent: boolean;
};

export type SessionRequest = SessionRequestDraft & {
  id: string;
  createdAt: string;
  status: SessionRequestStatus;
};

export const EMPTY_REQUEST: SessionRequestDraft = {
  topics: [],
  note: "",
  format: "any",
  dayParts: [],
  weekdays: [],
  nickname: "",
  contact: "",
  consent: false,
};

export const DAY_PARTS: DayPart[] = ["morning", "afternoon", "evening"];
export const WEEKDAYS: Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
