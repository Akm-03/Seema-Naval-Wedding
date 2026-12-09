import React from 'react';

/** Fine-line lotus. Inherits colour from `currentColor`. */
export const Lotus: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" className={className} aria-hidden="true">
    {/* centre petal */}
    <path d="M60 6 C70 19 70 38 60 53 C50 38 50 19 60 6 Z" />
    {/* inner petals */}
    <path d="M60 53 C42 49 27 38 27 21 C42 25 56 36 60 53 Z" />
    <path d="M60 53 C78 49 93 38 93 21 C78 25 64 36 60 53 Z" />
    {/* outer petals */}
    <path d="M60 53 C36 56 15 48 7 32 C24 31 46 38 60 53 Z" />
    <path d="M60 53 C84 56 105 48 113 32 C96 31 74 38 60 53 Z" />
    {/* inner vein */}
    <path d="M60 15 C63 26 63 38 60 47" strokeWidth="0.6" opacity="0.6" />
    {/* base */}
    <path d="M44 57 H76" strokeWidth="0.8" />
  </svg>
);

/**
 * Concentric fine-line arches (a "window" arch). Fixed 400×560 viewBox; stroke widths
 * are in viewBox units, so they stay hairline across the arch's 250–430px size range.
 */
export const ArchFrame: React.FC<{ className?: string }> = ({ className }) => {
  const arch = (inset: number) => {
    const r = 180 - inset;
    return `M${20 + inset} 540 V200 A${r} ${r} 0 0 1 ${380 - inset} 200 V540 Z`;
  };
  const draw = (d: string, delay: string, width: number, opacity = 1) => (
    <path
      d={d}
      pathLength={1}
      className="arch-line"
      style={{ ['--d' as string]: delay }}
      strokeWidth={width}
      opacity={opacity}
      strokeLinejoin="round"
    />
  );
  return (
    <svg viewBox="0 0 400 560" fill="none" stroke="currentColor" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {draw(arch(0), '0.1s', 1.3)}
      {draw(arch(9), '0.5s', 0.75, 0.7)}
      {draw(arch(18), '0.9s', 0.55, 0.45)}
      {/* apex + base diamonds */}
      <rect x="196" y="16" width="8" height="8" transform="rotate(45 200 20)" fill="var(--color-ivory)" strokeWidth="1" />
      <rect x="196" y="536" width="8" height="8" transform="rotate(45 200 540)" fill="var(--color-ivory)" strokeWidth="1" />
    </svg>
  );
};

/** Hairline rule with a small diamond in the middle. */
export const Divider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
    <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold" />
    <span className="block h-1.5 w-1.5 rotate-45 border border-gold" />
    <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold" />
  </div>
);

/** Section heading: small Hindi eyebrow, serif title, lotus. */
export const SectionHeading: React.FC<{ hindi: string; english: string }> = ({ hindi, english }) => (
  <div className="text-center mb-10 sm:mb-14">
    <p className="font-deva text-gold-deep text-base sm:text-lg">{hindi}</p>
    <h2 className="font-serif text-4xl sm:text-5xl font-medium text-ink mt-1 tracking-wide">{english}</h2>
    <Lotus className="mx-auto mt-4 h-7 w-14 text-gold" />
  </div>
);
