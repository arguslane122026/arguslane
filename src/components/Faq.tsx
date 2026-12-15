import Section from "./Section";
import { faqs } from "@/lib/content";

/** Common questions as an accordion. */
export default function Faq({ tone = "white" }: { tone?: "white" | "surface" }) {
  return (
    <Section id="faq" tone={tone} hatch>
      <h2 className="sr-only">Common questions</h2>
      <div className="border-t border-line-strong/60">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line-strong/60">
            <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink text-base leading-none transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="type-body max-w-2xl pb-6 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
