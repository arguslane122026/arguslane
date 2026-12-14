import ArgusRgus from "./ArgusRgus";

// Mark: a flat, frameless "A" drawn as two converging lane lines, with a dot (the Argus eye) as the crossbar.
// Keep in sync with src/app/icon.svg and public/logo-mark.svg.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path d="M13 53 L32 11" fill="none" stroke="var(--color-primary)" strokeWidth="11" strokeLinecap="round" />
      <path d="M32 11 L51 53" fill="none" stroke="var(--color-accent)" strokeWidth="11" strokeLinecap="round" />
      <circle cx="32" cy="41" r="5.5" fill="var(--color-primary-dark)" />
    </svg>
  );
}

/**
 * ArgusLane logo: the "A" mark, then the wordmark (bold "Argus" with a dot at the
 * centre of the "g", then light "Lane").
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
      <span className="font-sans text-xl tracking-tight">
        <ArgusRgus />
        <span className="font-light text-ink">Lane</span>
      </span>
    </span>
  );
}
