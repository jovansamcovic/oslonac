import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/src/6-shared/lib";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--teal)] text-[var(--cream)] hover:bg-[var(--teal-deep)] shadow-[0_1px_0_rgba(0,0,0,0.08)]",
  secondary:
    "bg-[var(--sand)] text-[var(--teal)] hover:bg-[var(--sand-deep)]",
  ghost: "bg-transparent text-[var(--teal)] hover:bg-[var(--teal)]/8",
  danger: "bg-[var(--clay)] text-white hover:bg-[var(--clay-deep)]",
};

export const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-150 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clay)] " +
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
