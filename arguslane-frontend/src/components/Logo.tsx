export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem] ${className}`}
    >
      Argus<span className="text-primary">Lane</span>
    </span>
  );
}
