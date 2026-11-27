import { cn } from "@/src/6-shared/lib";

type AvatarSize = "sm" | "md" | "lg";

const sizes: Record<AvatarSize, string> = {
  sm: "size-9 text-xs",
  md: "size-12 text-sm",
  lg: "size-20 text-xl",
};

type AvatarProps = {
  name: string;
  color?: string;
  size?: AvatarSize;
  className?: string;
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Avatar sa inicijalima — bez fotografija dok psiholozi ne daju saglasnost. */
export function Avatar({ name, color = "var(--sage)", size = "md", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-display font-semibold text-white",
        sizes[size],
        className,
      )}
      style={{ background: color }}
    >
      {getInitials(name)}
    </span>
  );
}
