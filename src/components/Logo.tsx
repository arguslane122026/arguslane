// Mark: a flat, frameless "A" drawn as two converging lane lines, with a dot (the Argus eye) as the crossbar.
// Keep in sync with src/app/icon.svg and public/logo-mark.svg.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path
        d="M13 53 L32 11"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M32 11 L51 53"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx="32" cy="41" r="5.5" fill="var(--color-primary-dark)" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
        Argus<span className="text-primary">Lane</span>
      </span>
    </span>
  );
}
