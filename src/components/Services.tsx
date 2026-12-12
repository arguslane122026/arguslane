import Link from "next/link";
import Icon from "./Icon";
import MoreLink from "./MoreLink";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="End-to-end AI services"
          description="From the first strategy conversation to models running in production, we cover every step of your AI journey."
        />

        <div data-reveal-group className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              data-spotlight
              className="group relative flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm shadow-primary/5 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white">
                <Icon name={s.icon} />
              </div>
              <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.description}
              </p>
              <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-sm text-ink/80">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
        <div data-reveal className="mt-12 text-center">
          <MoreLink href="/services">View all services in detail</MoreLink>
        </div>
      </div>
    </section>
  );
}
