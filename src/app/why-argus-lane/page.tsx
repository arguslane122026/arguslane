import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import { differentiators, principles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Why Argus Lane",
  description:
    "Why businesses choose Argus Lane as their AI consulting partner: outcome-first, vendor-neutral, secure by design.",
};

export default function WhyArgusLanePage() {
  return (
    <>
      <PageHeader
        eyebrow="Why Argus Lane"
        title="A partner that sees the whole picture"
        description="We combine business strategy, hands-on engineering and responsible AI practice, so your AI investments deliver results you can trust."
        backgroundVideo="/video/our-approach-robo.mp4"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading center={false} eyebrow="Our name" title="Inspired by Argus, the all-seeing guardian" />
            <div data-reveal-group className="mt-6 space-y-4 leading-relaxed text-muted sm:text-lg">
              <p>
                In Greek myth, Argus was a watchful giant with a hundred eyes who
                never missed a detail. That is the spirit we bring to every AI
                engagement.
              </p>
              <p>
                Successful AI depends on far more than a clever model. We keep
                watch over the whole picture: business value, data quality,
                technology choices, people and risk, so nothing important is
                overlooked.
              </p>
            </div>
          </div>
          <div data-reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-10 text-white shadow-2xl shadow-primary/25 sm:p-12">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <p className="relative text-2xl font-semibold leading-snug sm:text-3xl">
              &ldquo;Our job is to help you see further, and to make sure AI
              works for your business, your people and your customers.&rdquo;
            </p>
            <p className="relative mt-6 text-sm font-semibold uppercase tracking-wider text-white/80">
              The Argus Lane promise
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="What sets us apart" title="Why clients work with us" />
          <div data-reveal-group className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d, i) => (
              <div key={d.title} data-spotlight className="rounded-2xl border border-line bg-white p-7 shadow-sm shadow-primary/5">
                <span className="text-sm font-semibold text-accent-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Our principles" title="How we think about AI" />
          <div data-reveal-group className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} data-spotlight className="rounded-2xl bg-primary-light p-8">
                <h3 className="text-xl font-semibold text-primary-dark">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Let's see what AI can do for you" />
    </>
  );
}
