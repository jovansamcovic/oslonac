import type { ReactNode } from "react";

import { cn } from "@/src/6-shared/lib";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sage-deep)]">{eyebrow}</span>
      )}
      <Tag
        className={cn(
          "font-display text-balance text-[var(--teal)]",
          Tag === "h1" ? "text-4xl leading-[1.05] sm:text-5xl" : "text-2xl leading-tight sm:text-3xl",
        )}
      >
        {title}
      </Tag>
      {description && <p className="max-w-xl text-pretty leading-relaxed text-[var(--teal)]/70">{description}</p>}
    </div>
  );
}
