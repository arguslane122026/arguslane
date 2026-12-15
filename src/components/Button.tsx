import Link from "next/link";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

/** Class list for the one button shape, for <button> elements that can't use <Button>. */
export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `btn ${variant === "primary" ? "btn-primary" : "btn-secondary"} ${size === "sm" ? "btn-sm" : ""} ${className}`;
}

/** Link styled as the UI kit button: 48px tall (44 small), 12px radius, 15px / 500. */
export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} onClick={onClick} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}

/** Plain text link that sits beside a button, such as "See what we do". */
export function TextLink({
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
      className={`inline-flex h-12 items-center px-2 text-[0.9375rem] font-medium text-ink underline-offset-4 transition-colors hover:text-accent hover:underline ${className}`}
    >
      {children}
    </Link>
  );
}
