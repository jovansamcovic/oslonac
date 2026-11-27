import type { ReactNode } from "react";

type InfoRowProps = { icon: ReactNode; children: ReactNode };

export function InfoRow({ icon, children }: InfoRowProps) {
  return (
    <div className="flex items-start gap-2.5 text-sm text-[var(--teal)]/75">
      <span className="mt-0.5 shrink-0 text-[var(--sage-deep)] [&>svg]:size-4">{icon}</span>
      <span className="leading-snug">{children}</span>
    </div>
  );
}
