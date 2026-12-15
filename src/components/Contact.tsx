import ContactForm from "./ContactForm";
import { Label, pad } from "./Section";
import { getCountryOptions } from "@/lib/countries";

// Built once on the server so country names match between server and browser.
const countries = getCountryOptions();

const steps = [
  "Tell us your goals and constraints",
  "Meet us for a discovery call",
  "Get a proposal and statement of work",
];

/**
 * Enquiry form on the paper band, with "what happens next" steps.
 * `heading` is off on the Contact page, which already has a page header.
 */
export default function Contact({ heading = true }: { heading?: boolean }) {
  return (
    <section id="contact" className="scroll-mt-20 bg-paper py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          {heading ? (
            <>
              <Label className="mb-4">Contact</Label>
              <h2 className="type-heading max-w-md text-ink">let&apos;s find where AI fits.</h2>
              <p className="type-body mt-6 max-w-md text-muted">
                Tell us the problem you want to solve. We will help you find the right first step.
              </p>
            </>
          ) : (
            <h2 className="type-title text-ink">What happens next</h2>
          )}
          <ol className="mt-10 border-t border-line-strong/60">
            {steps.map((s, i) => (
              <li key={s} className="flex items-baseline gap-6 border-b border-line-strong/60 py-4">
                <span className="type-label w-6 shrink-0">{pad(i)}</span>
                <span className="text-ink">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <ContactForm countries={countries} />
        </div>
      </div>
    </section>
  );
}
