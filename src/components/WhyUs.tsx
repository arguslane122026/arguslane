import MoreLink from "./MoreLink";
import SectionHeading from "./SectionHeading";
import { differentiators } from "@/lib/content";

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            center={false}
            eyebrow="Why Argus Lane"
            title="A partner that sees the whole picture"
            description="Named after Argus, the all-seeing guardian of myth, we keep watch over every detail of your AI initiative: business value, data, technology, people and risk."
          />
          <MoreLink href="/why-argus-lane" className="mt-8">
            More about Argus Lane
          </MoreLink>
        </div>

        <div data-reveal-group className="grid gap-5 sm:grid-cols-2">
          {differentiators.map((d, i) => (
            <div
              key={d.title}
              data-spotlight
              className={`rounded-2xl border p-6 ${
                i % 3 === 0
                  ? "border-primary/15 bg-primary-light"
                  : "border-accent/20 bg-accent-light"
              }`}
            >
              <h3 className="text-lg font-semibold text-primary-dark">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {d.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
