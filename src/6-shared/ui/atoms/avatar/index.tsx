import { cn } from "@/src/6-shared/lib";

type AvatarSize = "sm" | "md" | "lg";

/** Avatar je LUK (prepoznatljiv oblik brenda), ne krug. */
const sizes: Record<AvatarSize, string> = {
  sm: "h-11 w-9 text-xs",
  md: "h-14 w-12 text-sm",
  lg: "h-28 w-22 text-3xl",
};

/** Brend tonovi za avatare — tekst je uvek Noć, kontrast ≥ 7:1. */
const TONES = ["var(--lilac)", "var(--lime)", "var(--ember)", "var(--sand-deep)"];

type AvatarProps = {
  name: string;
  /** Zastarelo (v2) — boja se sada bira iz brend palete po imenu. Ostavljeno radi kompatibilnosti. */
  color?: string;
  /** Eksplicitna pozadina (npr. za korisnikov profil) */
  tone?: string;
  /** Boja inicijala (podrazumevano Noć) */
  ink?: string;
  size?: AvatarSize;
  className?: string;
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

const toneFor = (name: string) => TONES[Array.from(name).reduce((sum, char) => sum + char.charCodeAt(0), 0) % TONES.length];

/** Avatar sa inicijalima — bez fotografija dok psiholozi ne daju saglasnost. */
export function Avatar({ name, tone, ink = "var(--night)", size = "md", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("shape-arch grid shrink-0 place-items-center font-display", sizes[size], className)}
      style={{ background: tone ?? toneFor(name), color: ink }}
    >
      {getInitials(name)}
    </span>
  );
}
