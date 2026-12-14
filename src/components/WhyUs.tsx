import MoreLink from "./MoreLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { differentiators } from "@/lib/content";

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="lg:sticky lg:top-28">
          <SectionHeading
            center={false}
            title="Our advantage"
            description="Building an agent is the easy part. We help you decide what is worth building, where in your business it belongs and how it stays governed after launch."
          />
          <MoreLink href="/who-we-are" className="mt-10">
            Read more about us
          </MoreLink>
        </Reveal>

        {/* One column beside the sticky heading on wide screens, so the longer descriptions stay readable */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {differentiators.map((d, i) => (
            <Reveal key={d.title} delay={i * 80}>
              <div className="slab h-full rounded-sm p-7">
                <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-6 text-3xl text-ink">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
