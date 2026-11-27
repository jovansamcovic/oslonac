import type { ReactNode } from "react";

type EmptyStateProps = { icon: ReactNode; title: string; description?: string; action?: ReactNode };

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[28px] border border-dashed border-[var(--line)] px-6 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-[var(--sand)] text-[var(--sage-deep)] [&>svg]:size-5">{icon}</span>
      <p className="font-display text-lg text-[var(--teal)]">{title}</p>
      {description && <p className="max-w-sm text-sm text-[var(--teal)]/65">{description}</p>}
      {action}
    </div>
  );
}
