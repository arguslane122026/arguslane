import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Section, { SectionIntro, pad } from "@/components/Section";
import CtaBanner from "@/components/CtaBanner";
import { approachSteps, areaSlug, engagementModels, serviceGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "How ArgusLane helps companies of every size find where AI fits, put it to work and govern it, and how we work with you.",
};

const arrow = (
  <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        label="What we do"
        title="let's build with people in the driver's seat."
        description="We help companies of every size adopt AI the right way, run it on the tools they already have, and govern it as it grows."
      />

      {serviceGroups.map((g, gi) => (
        <Section key={g.title} id={areaSlug(g.title)} tone={gi % 2 === 0 ? "surface" : "white"} hatch={gi > 0}>
          <SectionIntro label={pad(gi)} title={g.title} description={g.intro} split />
          <div className="mt-12 grid gap-10 border-t border-line-strong/60 pt-6 sm:mt-14 md:grid-cols-3 md:gap-12">
            {g.areas.map((a) => (
              <article key={a.title} id={areaSlug(a.title)} className="flex scroll-mt-28 flex-col">
                <h3 className="type-title text-ink">{a.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{a.problem}</p>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink">{a.fix}</p>
                <Link href="/contact" className="group mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-accent">
                  Talk to us {arrow}
                </Link>
              </article>
            ))}
          </div>
        </Section>
      ))}

      {/* How we work (this was the separate Approach page; /approach redirects here) */}
      <Section id="how-we-work" hatch>
        <SectionIntro
          label="How we work"
          title="a clear path from idea to impact."
          description="A decision point at every step, so you only go further when the evidence says so."
          split
        />
        <ol className="mt-12 grid gap-10 border-t border-line-strong/60 pt-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {approachSteps.map((s, i) => (
            <li key={s.title}>
              <span className="type-label">{pad(i)}</span>
              <h3 className="type-title mt-3 text-ink">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="ways-to-work-together" tone="surface" hatch>
        <SectionIntro
          label="Ways to work together"
          title="start small or go further."
          description="Every engagement is shaped around where you are."
          split
        />
        <div className="mt-12 grid gap-10 border-t border-line-strong/60 pt-6 sm:mt-14 md:grid-cols-3 md:gap-12">
          {engagementModels.map((m, i) => (
            <div key={m.title} className="flex flex-col">
              <span className="type-label">{pad(i)}</span>
              <h3 className="type-title mt-3 text-ink">{m.title}</h3>
              <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{m.text}</p>
              <p className="mt-5 border-t border-line pt-4 text-sm text-ink">
                <span className="text-muted">Best for: </span>
                {m.bestFor}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section hatch>
        <SectionIntro label="Explore" title="how else we can help." />
        <ul className="mt-12 border-t border-line-strong/60">
          {[
            { href: "/industries", title: "Industries", text: "The sectors we focus on." },
            { href: "/platform", title: "Platform", text: "ArgusAtlas and Your Enterprise Atlas." },
            { href: "/who-we-are", title: "Who we are", text: "Our story and how we think about AI." },
          ].map((c) => (
            <li key={c.href} className="border-b border-line-strong/60">
              <Link href={c.href} className="group grid items-baseline gap-2 py-6 lg:grid-cols-3 lg:gap-8">
                <span className="type-title text-ink transition-colors group-hover:text-accent">{c.title}</span>
                <span className="flex items-center justify-between gap-6 text-muted lg:col-span-2">
                  {c.text}
                  <span className="text-accent">{arrow}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
