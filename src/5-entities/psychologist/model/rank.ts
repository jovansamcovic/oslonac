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

/**
 * Medalja ranga je znak Oslonca u bojama ranga: fill = lopta, ink = polukrug i tekst
 * (≥ 4.5:1 na `soft` pozadini).
 */
export const RANK_COLORS: Record<RankId, { fill: string; soft: string; ink: string }> = {
  bronze: { fill: "#D08A55", soft: "#F6E3D3", ink: "#6E3612" },
  silver: { fill: "#9BA3B0", soft: "#E8EAEE", ink: "#363D49" },
  gold: { fill: "#E3B23C", soft: "#FBEFC6", ink: "#5E4100" },
  platinum: { fill: "#8FB8C6", soft: "#E1EEF2", ink: "#1D4150" },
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
