import Link from "next/link";
import Arrow from "./Arrow";

/** Uppercase accent link with a sliding arrow, for secondary calls to action. */
export default function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent ${className}`}
    >
      {children} <Arrow />
    </Link>
  );
}
