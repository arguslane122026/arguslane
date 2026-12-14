import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import { differentiators, principles, roiSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Who we are",
  description:
    "ArgusLane helps businesses of every size put AI to work the right way, and keep it working.",
};

export default function WhoWeArePage() {
  return (
    <>
      <PageHeader
        title="A partner that sees the whole picture."
        description="We help businesses of every size put AI to work the right way, and keep it working."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading center={false} title="Our story" />
            <div className="mt-6 space-y-4 leading-relaxed text-muted sm:text-lg">
              <p>
                In Greek myth, Argus was a watchful giant with a hundred eyes who
                never missed a detail. We took his name for what enterprises
                need from AI: full sight, and someone trustworthy at the gate.
              </p>
              <p>
                Today, every company is being told to use AI. Few are shown how.
                We sit beside your teams, find where AI makes a real difference,
                and make sure it is used safely and well.
              </p>
            </div>
          </div>
          <div className="border-l border-accent pl-8 sm:pl-10">
            <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">
              &ldquo;know where AI fits, decide with evidence, and keep people in
              the loop.&rdquo;
            </p>
            <p className="label mt-6 text-muted">
              The ArgusLane promise
            </p>
          </div>
        </div>
      </section>

      {/* How we drive ROI */}
      <section className="border-t border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              center={false}
              title="AI that earns its place"
              description="Adopting AI is easy. Getting real value from it is not. We make sure every step moves your business forward."
            />
          </div>
          <ol className="border-t border-line lg:col-span-7">
            {roiSteps.map((r, i) => (
              <li key={r.label} className="flex gap-6 border-b border-line py-6">
                <span className="pt-1 text-xs font-semibold tracking-[0.16em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-ink">
                  <span className="font-semibold">{r.label}</span>
                  <span className="text-muted"> – {r.text}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading title="Our advantage" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <div key={d.title} className="rounded-sm border border-line bg-background p-7">
                <span className="text-sm font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading title="Our approach" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="rounded-sm bg-primary-light p-8">
                <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="let's find where AI fits."
        description="Every business is different. Tell us about yours and we will show you what AI can do for it."
      />
    </>
  );
}
