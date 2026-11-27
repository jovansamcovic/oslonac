import type { Locale, TopicId } from "@/src/5-entities/topic";

export type SessionFormat = "online" | "in-person";

export type PsychologistContent = {
  /** npr. "Psiholog, KBT psihoterapeut" */
  title: string;
  /** Jedna rečenica za karticu */
  summary: string;
  bio: string[];
  /** Kako izgleda prvi razgovor sa njim/njom */
  firstSession: string;
};

export type Psychologist = {
  slug: string;
  name: string;
  /** Boja avatara */
  color: string;
  topics: TopicId[];
  formats: SessionFormat[];
  /** Pravac / modalitet, npr. "KBT", "Geštalt" — ne prevodi se */
  approaches: string[];
  languages: string[];
  /** Koliko besplatnih termina mesečno nudi */
  freeSlotsPerMonth: number;
  sessionsHeld: number;
  /** Godina od kada radi sa klijentima */
  practicingSince: number;
  /** Gde prima uživo (ako prima) */
  location?: string;
  /** Prihvata li učešće u grupnim seansama */
  leadsGroups: boolean;
  content: Record<Locale, PsychologistContent>;
};

export type PsychologistFilters = {
  topics: TopicId[];
  format: SessionFormat | "any";
};
