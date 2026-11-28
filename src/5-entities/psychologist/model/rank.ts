/**
 * Rang volontera prema broju održanih BESPLATNIH seansi preko Oslonca.
 * Prikazuje se pored objava i na profilu (stiker pehara).
 */
export type RankId = "bronze" | "silver" | "gold" | "platinum";

export type RankLevel = { id: RankId; min: number };

export const RANK_LEVELS: RankLevel[] = [
  { id: "bronze", min: 10 },
  { id: "silver", min: 25 },
  { id: "gold", min: 50 },
  { id: "platinum", min: 100 },
];

/** Boje stikera — puna (pehar), svetla (pozadina), tamna (tekst, ≥4.5:1 na svetloj). */
export const RANK_COLORS: Record<RankId, { fill: string; soft: string; ink: string }> = {
  bronze: { fill: "#C08457", soft: "#F6E7DA", ink: "#7A3F17" },
  silver: { fill: "#A3AAB4", soft: "#ECEEF1", ink: "#3F4752" },
  gold: { fill: "#D9A82B", soft: "#FBF0CC", ink: "#6B4B00" },
  platinum: { fill: "#7FA7B5", soft: "#E3EFF3", ink: "#214652" },
};

export type RankProgress = {
  current: RankLevel | null;
  next: RankLevel | null;
  /** 0–1, napredak od trenutnog do sledećeg nivoa */
  progress: number;
  /** Koliko besplatnih seansi fali do sledećeg nivoa */
  remaining: number;
};

export function getRank(freeSessions: number): RankProgress {
  const reached = RANK_LEVELS.filter((level) => freeSessions >= level.min);
  const current = reached.at(-1) ?? null;
  const next = RANK_LEVELS.find((level) => freeSessions < level.min) ?? null;
  const from = current?.min ?? 0;
  const progress = next ? (freeSessions - from) / (next.min - from) : 1;
  return { current, next, progress: Math.max(0, Math.min(1, progress)), remaining: next ? next.min - freeSessions : 0 };
}
