import Link from "next/link";
import Logo from "./Logo";
import { navLinks } from "@/lib/content";

// Cached so the page can still be prerendered; revalidates with the default cache profile.
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const col = "label text-accent";
const link = "text-muted transition hover:text-ink";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-2">
          <div>
            <Logo />
            {/* <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              At Argus Lane, we provide applied AI consulting and AI-native wayfinding for the enterprise.
            </p> */}
          </div>

          <div>
            <h3 className={col}>Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
              ))}
            </ul>
          </div>


        </div>
      </div>

      <div className="border-t border-line">
        <p className="label mx-auto max-w-7xl px-5 py-6 text-muted sm:px-8">
          © <CurrentYear /> Argus Lane. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
