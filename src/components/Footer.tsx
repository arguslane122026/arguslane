import Link from "next/link";
import Logo from "./Logo";
import { navLinks } from "@/lib/content";

// Stamped in at build time (see next.config.ts), so it works in static exports too.
const year = process.env.BUILD_YEAR;

export default function Footer() {
  return (
    <footer className="border-t border-line bg-background">
      <div className="shell flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <Link href="/" aria-label="ArgusLane home" className="self-start md:self-auto">
          <Logo />
        </Link>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p>© {year} ArgusLane. All rights reserved.</p>
      </div>
    </footer>
  );
}
