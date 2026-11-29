import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/src/6-shared/lib";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export const buttonVariants: Record<ButtonVariant, string> = {
  /** Žar — jedna glavna akcija po ekranu. Tekst je Noć (bela na žaru nema dovoljno kontrasta). */
  primary: "bg-[var(--ember)] text-[var(--night)] hover:bg-[#ff7451]",
  /** Obris od 2px u boji Noći */
  secondary:
    "border-2 border-[var(--night)] bg-transparent text-[var(--night)] hover:bg-[var(--night)] hover:text-[var(--cream)]",
  ghost: "bg-transparent text-[var(--night)] hover:bg-[var(--night)]/8",
  danger: "bg-[var(--clay-deep)] text-white hover:bg-[#962c14]",
};

export const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-150 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--night)] " +
  "disabled:cursor-not-allowed disabled:opacity-50";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  leftIcon,
  rightIcon,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonBase, buttonVariants[variant], buttonSizes[size], fullWidth && "w-full", className)}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
