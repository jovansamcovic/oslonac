import type { Locale } from "@/src/5-entities/topic";

export type Sponsor = {
  id: string;
  name: string;
  tagline: Record<Locale, string>;
  background: string;
  foreground: string;
  href?: string;
};
