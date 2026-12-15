import Link from "next/link";

export default function MoreLink({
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
      className={`group inline-flex items-center gap-3 text-base font-medium text-accent hover:text-ink ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line transition group-hover:translate-x-1 group-hover:border-accent"
      >
        →
      </span>
    </Link>
  );
}
