import { cn } from "@/src/6-shared/lib";

/** Znak Oslonca: dve ruke/luka koje se oslanjaju jedna na drugu. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <circle cx="16" cy="16" r="16" fill="var(--teal)" />
      <path d="M9 22c0-6 3-10 7-12" stroke="var(--sage)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M23 22c0-6-3-10-7-12" stroke="var(--clay)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="16" cy="9.5" r="2" fill="var(--cream)" />
    </svg>
  );
}
