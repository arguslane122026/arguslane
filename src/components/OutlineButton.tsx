import Link from "next/link";

/** Square, outlined button with wide-tracked caps and a long arrow. */
export default function OutlineButton({
  href,
  children,
  className = "",
  size = "md",
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md";
  onClick?: () => void;
}) {
  const pad = size === "sm" ? "gap-3 px-5 py-2.5 text-xs" : "gap-5 px-9 py-5 text-sm";
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-center border border-white/30 bg-transparent font-semibold uppercase tracking-[0.28em] text-ink transition duration-300 hover:border-accent hover:bg-white/5 hover:text-accent ${pad} ${className}`}
    >
      {children}
      <svg
        viewBox="0 0 36 12"
        className={`${size === "sm" ? "w-6" : "w-9"} shrink-0 transition-transform duration-300 group-hover:translate-x-1.5`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M0 6h34M29 1l5 5-5 5" />
      </svg>
    </Link>
  );
}
