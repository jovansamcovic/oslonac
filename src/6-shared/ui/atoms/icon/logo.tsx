import { cn } from "@/src/6-shared/lib";

type LogoMarkProps = {
  className?: string;
  /** Boja lopte (podrazumevano Žar) */
  ball?: string;
  /** Boja polukruga / „činije“ (podrazumevano Noć) */
  base?: string;
};

/** Znak Oslonca: lopta koja se oslanja na polukrug. Polukrug nosi, lopta se odmara. */
export function LogoMark({ className, ball = "var(--ember)", base = "var(--night)" }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 44 40" aria-hidden="true" className={cn("h-7 w-[31px] shrink-0", className)}>
      <circle cx="22" cy="13" r="10" fill={ball} />
      <path d="M2 23h40a20 17 0 0 1-40 0z" fill={base} />
    </svg>
  );
}
