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
  const pad = size === "sm" ? "gap-2.5 px-4 py-2 text-[0.65rem]" : "gap-4 px-6 py-3.5 text-xs";
  return (
    <Link
      href={href}
      onClick={onClick}
      data-magnetic
      className={`group inline-flex items-center justify-center border border-line-strong bg-transparent font-semibold uppercase tracking-[0.24em] text-ink transition-[color,background-color,border-color] duration-300 hover:border-accent hover:bg-ink/5 hover:text-accent ${pad} ${className}`}
    >
      {children}
      <svg
        viewBox="0 0 36 12"
        className={`${size === "sm" ? "w-5" : "w-7"} shrink-0 transition-transform duration-300 group-hover:translate-x-1.5`}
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
