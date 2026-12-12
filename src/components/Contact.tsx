import ContactForm from "./ContactForm";
import SectionHeading from "./SectionHeading";

const steps = [
  "Share your goals and challenges",
  "Get a free discovery call with an AI consultant",
  "Receive a tailored proposal and roadmap",
];

/**
 * Enquiry form with "what happens next" steps.
 * `heading` is off on the Contact page, which already has a page header.
 */
export default function Contact({ heading = true }: { heading?: boolean }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-gradient-to-r from-primary/15 to-accent/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          {heading ? (
            <SectionHeading
              center={false}
              eyebrow="Get in touch"
              title="Let's build your AI advantage"
              description="Tell us where you are on your AI journey. We will help you work out the next best step."
            />
          ) : (
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              What happens next
            </h2>
          )}
          <ol data-reveal-group data-stagger="0.12" className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4 text-ink/85">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-primary ring-1 ring-primary/20">
                  {i + 1}
                </span>
                <span className="pt-1">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal data-reveal-delay="0.1" className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
