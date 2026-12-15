import ContactForm from "./ContactForm";
import SectionHeading from "./SectionHeading";
import { getCountryOptions } from "@/lib/countries";

// Built once on the server so country names match between server and browser.
const countries = getCountryOptions();

const steps = [
  "Tell us your goals and constraints",
  "Meet us for a discovery call",
  "Get a proposal and statement of work",
];

/**
 * Enquiry form with "what happens next" steps.
 * `heading` is off on the Contact page, which already has a page header.
 */
export default function Contact({ heading = true }: { heading?: boolean }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          {heading ? (
            <SectionHeading
              center={false}
              title="Connect with us"
              description="Tell us the problem you want to solve. We will help you find the right first step."
            />
          ) : (
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              What happens next
            </h2>
          )}
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4 text-ink/85">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-accent ring-1 ring-primary/20">
                  {i + 1}
                </span>
                <span className="pt-1">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-3">
          <ContactForm countries={countries} />
        </div>
      </div>
    </section>
  );
}
