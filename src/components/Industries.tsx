import MoreLink from "./MoreLink";
import SectionHeading from "./SectionHeading";
import { industries } from "@/lib/content";

export default function Industries() {
  return (
    <section id="industries" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Industries"
          title="AI expertise across sectors"
          description="We adapt proven AI patterns to the regulations, data and workflows of your industry."
        />
        <ul data-reveal-group data-stagger="0.05" className="mt-12 flex flex-wrap justify-center gap-3">
          {industries.map(({ name }) => (
            <li
              key={name}
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink/85 shadow-sm shadow-primary/5 transition-colors hover:border-accent hover:text-primary sm:text-base"
            >
              {name}
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-12 text-center">
          <MoreLink href="/industries">Explore industry use cases</MoreLink>
        </div>
      </div>
    </section>
  );
}
