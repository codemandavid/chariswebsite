/** The "steps" motif from the logo, used as a decorative divider. */
export function Steps({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 64" className={className} aria-hidden fill="currentColor">
      <path d="M118 2 L238 4 L238 7 L118 4 Z" />
      <path d="M86 18 L238 21 L238 25 L86 20 Z" />
      <path d="M50 35 L238 39 L238 44 L50 37 Z" />
      <path d="M8 53 L238 58 L238 64 L8 55 Z" />
    </svg>
  );
}

export function Roof({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 270 60" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M3 56 C 80 50, 150 36, 222 4 C 236 18, 252 34, 268 50" />
    </svg>
  );
}
