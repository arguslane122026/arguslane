import SectionHeading from "./SectionHeading";
import TextLink from "./TextLink";
import { faqs } from "@/lib/content";

/** Common questions as an accordion. */
export default function Faq({ surface = false }: { surface?: boolean }) {
  return (
    <section id="faq" className={`border-t border-line py-20 sm:py-28 ${surface ? "bg-surface" : "bg-background"}`}>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading center={false} title="Common questions" description="Have a question that is not here? We are happy to talk it through." />
          <TextLink href="/contact" className="mt-8">Ask us</TextLink>
        </div>
        <div className="border-t border-line lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
