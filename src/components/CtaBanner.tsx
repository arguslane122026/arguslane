import OutlineButton from "./OutlineButton";

/** Closing call-to-action used at the bottom of inner pages. */
export default function CtaBanner({
  title = "decide with evidence. deploy with control.",
  // description = "Contact us to start the conversation.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-t border-line bg-background px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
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
