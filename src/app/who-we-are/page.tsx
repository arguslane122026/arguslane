import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import { differentiators, principles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Who we are",
  description:
    "At ArgusLane, we give vendor-neutral advice, honest go or no-go calls, outputs you own, and evaluation before launch.",
};

export default function WhoWeArePage() {
  return (
    <>
      <PageHeader
        title="A partner that sees the whole picture."
        description="We scope, score, pilot and evaluate AI work, and capture the knowledge it relies on."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading center={false} title="Inspired by Argus, the all-seeing guardian" />
            <div className="mt-6 space-y-4 leading-relaxed text-muted sm:text-lg">
              <p>
                In Greek myth, Argus was a watchful giant with a hundred eyes who
                never missed a detail. That is the spirit we bring to every
                engagement.
              </p>
              <p>
                We look at value, risk and data readiness together, so every use
                case gets a clear go, wait or no-go call.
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

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading title="What you can count on" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
          <SectionHeading title="How we think about AI" />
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

      <CtaBanner title="let's find where AI fits." />
    </>
  );
}
