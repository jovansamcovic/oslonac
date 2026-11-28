import type { ReactNode } from "react";

export function ProfileSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--teal)]/60">{title}</h2>
      {children}
    </section>
  );
}
