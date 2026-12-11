import ArgusRgus from "./ArgusRgus";

/**
 * ArgusLane wordmark: bold "Argus" with a dot at the centre of the "g", then light "Lane".
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="font-sans text-xl tracking-tight">
        <ArgusRgus />
        <span className="font-light text-ink">Lane</span>
      </span>
    </span>
  );
}
