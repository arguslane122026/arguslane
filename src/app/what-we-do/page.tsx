import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { approachSteps, areaSlug, engagementModels, serviceGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "How ArgusLane helps companies of every size find where AI fits, put it to work and govern it, and how we work with you.",
};

const arrow = (
  <svg viewBox="0 0 36 12" className="w-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M0 6h34M29 1l5 5-5 5" />
  </svg>
);

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        title="what we do."
        description="We help companies of every size adopt AI the right way, run it on the tools they already have, and govern it as it grows."
      />

      <div className="bg-background pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl space-y-24 px-5 sm:px-8">
          {serviceGroups.map((g) => (
            <section key={g.title} id={areaSlug(g.title)} aria-labelledby={`${areaSlug(g.title)}-title`} className="scroll-mt-28">
              <Reveal>
                <h2 id={`${areaSlug(g.title)}-title`} className="font-display text-3xl text-ink sm:text-4xl">
                  {g.title}
                </h2>
                <p className="mt-3 max-w-xl text-muted">{g.intro}</p>
              </Reveal>

              <Reveal>
              <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
                {g.areas.map((a) => (
                    <article key={a.title} id={areaSlug(a.title)} className="flex h-full scroll-mt-28 flex-col bg-background p-7 sm:p-8">
                      <span className="h-0.5 w-10 bg-accent" aria-hidden="true" />
                      <h3 className="font-display mt-6 text-2xl text-ink">{a.title}</h3>
                      <p className="mt-4 text-sm leading-relaxed text-muted">{a.problem}</p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink">{a.fix}</p>
                      <Link
                        href="/contact"
                        className="group mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
                      >
                        Talk to us {arrow}
                      </Link>
                    </article>
                ))}
              </div>
              </Reveal>
            </section>
          ))}
        </div>
      </div>

      {/* How we work (this was the separate Approach page; /approach redirects here) */}
      <section id="how-we-work" aria-labelledby="how-we-work-title" className="scroll-mt-28 border-t border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 id="how-we-work-title" className="font-display text-3xl text-ink sm:text-4xl">
              How we work
            </h2>
            <p className="mt-3 max-w-xl text-muted">A clear path from idea to impact, with a decision point at every step.</p>
          </Reveal>
          <Reveal>
            <ol className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {approachSteps.map((s, i) => (
                <li key={s.title} className="flex flex-col bg-background p-7 sm:p-8">
                  <span className="text-xs font-semibold tracking-[0.16em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-6 text-3xl text-ink">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Ways to work together */}
      <section id="ways-to-work-together" aria-labelledby="ways-to-work-together-title" className="scroll-mt-28 border-t border-line bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 id="ways-to-work-together-title" className="font-display text-3xl text-ink sm:text-4xl">
              Ways to work together
            </h2>
            <p className="mt-3 max-w-xl text-muted">Start small or go further. Every engagement is shaped around where you are.</p>
          </Reveal>
          <Reveal>
            <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
              {engagementModels.map((m) => (
                <div key={m.title} className="flex flex-col bg-background p-7 sm:p-8">
                  <span className="h-0.5 w-10 bg-accent" aria-hidden="true" />
                  <h3 className="font-display mt-6 text-2xl text-ink">{m.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{m.text}</p>
                  <p className="mt-6 border-t border-line pt-4 text-sm text-ink">
                    <span className="text-muted">Best for: </span>
                    {m.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How else we can help */}
      <section className="border-t border-line bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">How else we can help</h2>
          <div className="mt-8 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {[
              { href: "/industries", title: "Industries", text: "The sectors we focus on." },
              { href: "/platform", title: "Platform", text: "ArgusAtlas and Your Enterprise Atlas." },
              { href: "/who-we-are", title: "Who we are", text: "Our story and how we think about AI." },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="group flex items-center justify-between gap-6 bg-background p-7 transition-colors hover:bg-surface sm:p-8">
                <span>
                  <span className="font-display block text-2xl text-ink">{c.title}</span>
                  <span className="mt-2 block text-sm text-muted">{c.text}</span>
                </span>
                <span className="text-accent">{arrow}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
