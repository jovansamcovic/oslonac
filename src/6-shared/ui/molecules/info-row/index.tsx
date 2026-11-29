import type { ReactNode } from "react";

type InfoRowProps = { icon: ReactNode; children: ReactNode };

export function InfoRow({ icon, children }: InfoRowProps) {
  return (
    <div className="flex items-start gap-2.5 text-sm text-[var(--night)]/80">
      <span className="mt-0.5 shrink-0 text-[var(--night)] [&>svg]:size-4">{icon}</span>
      <span className="min-w-0 leading-snug">{children}</span>
    </div>
  );
}
