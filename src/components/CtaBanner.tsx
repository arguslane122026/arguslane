import OutlineButton from "./OutlineButton";

/** Closing call-to-action used at the bottom of inner pages. */
export default function CtaBanner({
  title = "Let's talk.",
  // description = "Tell us what you want AI to do for your business. We will help you find where to start.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-t border-line bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="font-display max-w-3xl text-4xl leading-[1.05] text-ink sm:text-6xl">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {/* {description} */}
        </p>
        <OutlineButton href="/contact" className="mt-10">
          Contact us
        </OutlineButton>
      </div>
    </section>
  );
}
