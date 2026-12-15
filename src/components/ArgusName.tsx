import ArgusRgus from "./ArgusRgus";

/**
 * A product name set like the ArgusLane logo: bold accent "Argus" with a dot in the
 * "g", then the suffix (for example "Atlas") in light white.
 */
export default function ArgusName({ suffix, className = "" }: { suffix: string; className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">Argus{suffix}</span>
      <span aria-hidden="true">
        <ArgusRgus />
        <span className="font-light text-ink">{suffix}</span>
      </span>
    </span>
  );
}
