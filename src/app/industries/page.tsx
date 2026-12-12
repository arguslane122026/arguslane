import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industries ArgusLane focuses on: financial services, healthcare, consumer and retail, industrials and energy, technology, media and telecom, and the public sector.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="industries we focus on."
        description="Every sector has its own rules, data and pressures. We shape our work around them."
      />

      <section className="bg-background pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group flex h-full flex-col bg-background p-7 transition-colors hover:bg-surface sm:p-8"
                >
                  <span className="h-0.5 w-10 bg-accent" aria-hidden="true" />
                  <h2 className="font-display mt-6 text-2xl text-ink">{ind.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{ind.description}</p>
                  <ul className="mt-6 flex-1 space-y-2 border-t border-line pt-5">
                    {ind.subsectors.map((s) => (
                      <li key={s} className="text-sm text-ink/85">{s}</li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Explore <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Don't see your industry?"
        description="Tell us about your business and we will show you where AI fits."
      />
    </>
  );
}
