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
  /** Broj održanih BESPLATNIH seansi preko Oslonca — iz njega se računa rang (vidi model/rank.ts) */
  sessionsHeld: number;
  /** Priložio/la dokaz o diplomi i licenci (ili superviziji) i Oslonac ga je proverio */
  verified: boolean;
  /** Cena plaćene seanse (50 min) u dinarima */
  pricePerSession: number;
  /** Kontakt koji se štampa na vaučeru. TODO(BE): pravi podaci iz profila psihologa */
  phone: string;
  /** Adresa ordinacije (za vaučer i uživo seanse) */
  address?: string;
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
