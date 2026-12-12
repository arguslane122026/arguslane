import Link from "next/link";

/** Closing call-to-action used at the bottom of inner pages. */
export default function CtaBanner({
  title = "Ready to put AI to work?",
  description = "Book a free discovery call and find out where AI can make the biggest difference for your business.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
      <div
        data-reveal
        data-glow-area
        className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark px-6 py-14 text-center shadow-2xl shadow-primary/25 sm:px-12 sm:py-16">
        <div
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/40 blur-3xl"
          aria-hidden="true"
        />
        <div data-glow className="bg-accent/35" aria-hidden="true" />
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {description}
          </p>
          <Link
            href="/contact"
            data-magnetic
            className="mt-8 inline-flex rounded-full bg-white px-7 py-3.5 text-base font-semibold text-primary shadow-lg transition-[color,background-color,border-color,box-shadow] duration-300 hover:bg-accent-light"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
