import Link from "next/link";
import Logo from "./Logo";
import { navLinks, services } from "@/lib/content";

// Cached so the page can still be prerendered; revalidates with the default cache profile.
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-primary-light">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            AI consulting that turns ambition into working systems: strategy,
            generative AI, agents, machine learning and data.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="text-muted hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center text-xs text-muted sm:px-8 sm:text-left">
          © <CurrentYear /> Argus Lane. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
