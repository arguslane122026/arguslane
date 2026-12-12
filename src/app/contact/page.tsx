import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import SectionHeading from "@/components/SectionHeading";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free discovery call with Argus Lane and find out where AI can make the biggest difference for your business.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build your AI advantage"
        description="Tell us where you are on your AI journey. We will get back to you to arrange a free discovery call."
        backgroundVideo="/video/contact-us.mp4"
      />

      <Contact heading={false} />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <div data-reveal-group data-stagger="0.06" className="mt-10 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-line bg-white p-6 shadow-sm shadow-primary/5 open:border-accent/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
