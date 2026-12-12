import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI strategy, generative AI, AI agents, machine learning, computer vision, data engineering, responsible AI and AI training from Argus Lane.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="AI services that take you from idea to impact"
        description="Whether you are exploring AI for the first time or scaling solutions across the business, we bring the strategy, engineering and enablement to make it work."
        backgroundVideo="/video/serives.mp4"
      />

      {/* Quick jump list */}
      <nav aria-label="Services" className="border-b border-line bg-white">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 sm:flex-wrap sm:px-8">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <Link
                href={`#${s.slug}`}
                className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium text-ink/80 transition hover:border-accent hover:bg-primary-light hover:text-primary"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              data-reveal
              data-spotlight
              className="grid gap-8 rounded-3xl border border-line bg-white p-6 shadow-sm shadow-primary/5 sm:p-10 lg:grid-cols-5 lg:gap-12"
            >
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/20">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <span className="text-sm font-semibold text-accent-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {s.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted">{s.overview}</p>
              </div>

              <div data-reveal-group data-stagger="0.12" className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
                <div className="rounded-2xl bg-primary-light p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
                    What we deliver
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                        <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-primary" fill="currentColor" aria-hidden="true">
                          <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" />
                        </svg>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-accent-light p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-dark">
                    Outcomes
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CtaBanner
        title="Not sure which service you need?"
        description="Tell us about your goals and we will recommend the right starting point, with no obligation."
      />
    </>
  );
}
