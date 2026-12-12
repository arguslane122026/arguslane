import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import { engagementModels, processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Argus Lane delivers AI projects: discover, design, build and scale, with flexible engagement models.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our approach"
        title="A clear path from idea to impact"
        description="Our four-step delivery process reduces risk, shows value early and leaves your team ready to own what we build together."
        backgroundVideo="/video/Argus-lane-stat.mp4"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <span
            data-scrub-line="y"
            className="absolute bottom-8 left-[2.75rem] top-8 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary via-accent to-primary/20 sm:left-[4rem]"
            aria-hidden="true"
          />
          <ol data-reveal-group data-stagger="0.12">
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-12 last:pb-0 sm:gap-8">
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-base font-semibold text-white shadow-lg shadow-primary/20 ring-4 ring-white sm:h-16 sm:w-16 sm:text-lg">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="flex-1 rounded-2xl border border-line bg-white p-6 shadow-sm shadow-primary/5 sm:p-8">
                <h2 className="text-2xl font-semibold text-ink">{step.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {step.activities.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-ink/85">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Ways to work together"
            title="Engagement models that fit your needs"
            description="Start small or go big. We shape every engagement around where you are today."
          />
          <div data-reveal-group className="mt-12 grid gap-6 md:grid-cols-3">
            {engagementModels.map((m) => (
              <div
                key={m.title}
                data-spotlight
                className="flex flex-col rounded-2xl border border-line bg-white p-8 shadow-sm shadow-primary/5 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/10"
              >
                <h3 className="text-xl font-semibold text-ink">{m.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{m.description}</p>
                <p className="mt-6 rounded-xl bg-primary-light px-4 py-3 text-sm text-primary">
                  <span className="font-semibold">Best for:</span> {m.bestFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
