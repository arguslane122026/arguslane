import MoreLink from "./MoreLink";
import SectionHeading from "./SectionHeading";
import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="relative bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our approach"
          title="From idea to impact in four steps"
          description="A proven, transparent delivery process that reduces risk and gets value into your hands quickly."
        />

        <div className="relative mt-14">
          <div
            data-scrub-line="x"
            className="absolute left-0 right-0 top-7 hidden h-0.5 bg-gradient-to-r from-primary/10 via-accent/50 to-primary/10 lg:block"
            aria-hidden="true"
          />
          <ol data-reveal-group data-stagger="0.15" className="grid gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative">
                <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-lg font-semibold text-white shadow-lg shadow-primary/20 ring-4 ring-surface">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal className="mt-12 text-center">
          <MoreLink href="/approach">See how we work</MoreLink>
        </div>
      </div>
    </section>
  );
}
