/** Apstraktna ilustracija: dva luka koja se oslanjaju jedan na drugi. */
export function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 360" aria-hidden="true" className="h-auto w-full max-w-[420px]">
      <circle cx="200" cy="190" r="160" fill="var(--sage-soft)" />
      <circle cx="290" cy="90" r="38" fill="var(--clay-soft)" />
      <path d="M90 320c0-110 50-190 110-220" stroke="var(--sage-deep)" strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d="M310 320c0-110-50-190-110-220" stroke="var(--clay)" strokeWidth="26" strokeLinecap="round" fill="none" />
      <circle cx="200" cy="82" r="20" fill="var(--teal)" />
      <circle cx="120" cy="120" r="6" fill="var(--teal)" opacity="0.25" />
      <circle cx="320" cy="200" r="8" fill="var(--teal)" opacity="0.18" />
    </svg>
  );
}
