/**
 * "Argus" in bold accent, with a slightly oval dot floating in the middle of the "g".
 * Positions are in em, measured from Geist Bold, and assume the line-height-1 box below.
 */
export default function ArgusRgus() {
  return (
    <span className="font-bold text-accent">
      Ar
      <span className="relative inline-block leading-none">
        g
        <span
          aria-hidden="true"
          className="absolute rounded-full bg-accent"
          style={{ left: "0.25em", top: "0.5175em", width: "0.1em", height: "0.125em" }}
        />
      </span>
      us
    </span>
  );
}
