import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Section, { pad } from "@/components/Section";
import CtaBanner from "@/components/CtaBanner";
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
        label="Industries"
        title="industries we focus on."
        description="Every sector has its own rules, data and pressures. We shape our work around them."
      />

      <Section tone="surface">
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.slug} className="border-t border-line-strong/60 pt-5">
              <Link href={`/industries/${ind.slug}`} className="group flex h-full flex-col">
                <span className="type-label">{pad(i)}</span>
                <h2 className="type-title mt-3 text-ink transition-colors group-hover:text-accent">{ind.name}</h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{ind.description}</p>
                <ul className="mt-5 flex flex-1 flex-wrap content-start gap-x-5 gap-y-2">
                  {ind.subsectors.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 text-[0.9375rem] font-medium text-accent group-hover:underline group-hover:underline-offset-4">
                  Explore
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title="don't see your industry?"
        description="Tell us about your business and we will show you where AI fits."
      />
    </>
  );
}
