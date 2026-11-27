import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  optional?: string;
  children: ReactNode;
};

export function FormField({ label, htmlFor, hint, error, optional, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="flex items-baseline justify-between gap-2 text-sm font-medium text-[var(--teal)]">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-[var(--teal)]/50">{optional}</span>}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs text-[var(--clay-deep)]">{error}</p>
      ) : (
        hint && <p className="text-xs leading-relaxed text-[var(--teal)]/60">{hint}</p>
      )}
    </div>
  );
}
