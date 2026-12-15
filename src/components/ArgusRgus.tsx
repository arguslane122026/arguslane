/**
 * "Argus" in bold, with a slightly oval dot floating in the middle of the "g".
 * Positions are in em, measured from Inter Bold, and assume the line-height-1 box below.
 */
export default function ArgusRgus({ className = "text-accent" }: { className?: string }) {
  return (
    <span className={`font-bold ${className}`}>
      Ar
      <span className="relative inline-block leading-none">
        g
        <span
          aria-hidden="true"
          className="absolute rounded-full bg-current"
          style={{ left: "0.25em", top: "0.5175em", width: "0.1em", height: "0.125em" }}
        />
      </span>
      us
    </span>
  );
}
