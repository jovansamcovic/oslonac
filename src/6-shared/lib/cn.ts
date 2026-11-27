/** Spaja Tailwind klase i preskače falsy vrednosti. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
