/** Long thin arrow used in text links; slides right when its parent .group is hovered. */
export default function Arrow({ className = "w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 12"
      className={`shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M0 6h34M29 1l5 5-5 5" />
    </svg>
  );
}
