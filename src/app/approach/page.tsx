import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import TextLink from "@/components/TextLink";
import { approachSteps, engagementModels } from "@/lib/content";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How ArgusLane works: discover, decide, deliver and govern, with a clear decision at every step.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHeader
        title="how we work."
        description="A clear path from idea to impact, with a decision point at every step."
      />

      {/* Four steps */}
      <section className="bg-background pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <ol className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {approachSteps.map((s, i) => (
                <li key={s.title} className="flex flex-col bg-background p-7 sm:p-8">
                  <span className="text-xs font-semibold tracking-[0.16em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display mt-6 text-3xl text-ink">{s.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Ways to work together */}
      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Ways to work together</h2>
          <p className="mt-3 max-w-xl text-muted">Start small or go further. Every engagement is shaped around where you are.</p>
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
          <TextLink href="/what-we-do" className="mt-10">See what we do</TextLink>
        </div>
      </section>

      <CtaBanner
        title="Ready to put AI to work?"
        description="Tell us where you are today and we will suggest the right way to start."
      />
    </>
  );
}
