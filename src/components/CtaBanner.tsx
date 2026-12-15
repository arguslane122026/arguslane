import Button from "./Button";
/** Closing call to action at the bottom of inner pages, on the paper band. */
export default function CtaBanner({
  title = "let's talk.",
  description = "Tell us what you want AI to do for your business. We will help you find where to start.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="type-heading max-w-2xl text-ink">
            {title}
          </h2>
          <p className="type-body mt-6 max-w-xl text-muted">{description}</p>
        </div>
        <Button href="/contact" className="self-start lg:self-auto">
          Contact us
        </Button>
      </div>
    </section>
  );
}
