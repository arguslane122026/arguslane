import Link from "next/link";
import Logo from "./Logo";
import { navLinks } from "@/lib/content";

// Cached so the page can still be prerendered; revalidates with the default cache profile.
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const link = "text-muted transition hover:text-ink";

export default function Footer() {
  return (
    <footer className="font-[family-name:var(--font-montserrat)] relative overflow-hidden border-t border-line bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 py-14 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="font-[family-name:var(--font-montserrat)] text-[0.72rem] font-medium tracking-[0.16em] uppercase mx-auto max-w-7xl px-5 py-6 text-muted sm:px-8">
          © <CurrentYear /> ArgusLane. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
