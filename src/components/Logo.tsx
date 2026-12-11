import ArgusMark from "./ArgusMark";

/** Argus mark plus wordmark. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <ArgusMark className="h-9 w-9 text-accent" />
      <span className="text-xl font-medium tracking-tight text-ink">
        Argus<span className="text-accent"> Lane</span>
      </span>
    </span>
  );
}
