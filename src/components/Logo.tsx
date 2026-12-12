// Mark: an "A" drawn as two converging lane lines, with an eye (Argus) as the crossbar.
// Keep in sync with src/app/icon.svg and public/logo-mark.svg.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="al-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a5b8b" />
          <stop offset="1" stopColor="#5e3a5f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#al-g)" />
      <path
        d="M15 51 L32 13 L49 51"
        fill="none"
        stroke="#fff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M19 39 Q32 28.5 45 39 Q32 49.5 19 39 Z" fill="#fff" />
      <circle cx="32" cy="39" r="4" fill="var(--color-accent)" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
        Argus<span className="text-primary">Lane</span>
      </span>
    </span>
  );
}
