import Section, { pad } from "./Section";
import { differentiators } from "@/lib/content";

/**
 * Our advantage, as a grid of short numbered points.
 * `long` shows the full descriptions (used on the Who we are page).
 */
export default function WhyUs({ long = false, tone = "surface" }: { long?: boolean; tone?: "white" | "surface" }) {
  return (
    <Section id="why-us" tone={tone} className={long ? "" : "pt-20! sm:pt-24!"}>
      <p className="type-label">Our advantage</p>
      <ul className="mt-4 grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {differentiators.map((d, i) => (
          <li key={d.title} className="border-t border-line-strong/60 pt-5">
            <span className="type-label">{pad(i)}</span>
            <h3 className="mt-3 text-xl font-medium tracking-[-0.01em] text-ink">{d.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
              {long ? d.description : d.short}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
