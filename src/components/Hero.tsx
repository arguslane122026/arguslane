import Button, { TextLink } from "./Button";

export default function Hero() {
  return (
    <section id="top" className="bg-background pb-24 pt-36 sm:pb-32 sm:pt-44">
      <div className="shell">
        <h1 className="type-display max-w-3xl text-ink">clarity before commitment.</h1>

        <p className="type-body mt-8 max-w-xl text-muted">
          We turn AI ambition into work that runs. A partner that maps the path, proves the
          value, and keeps people in control.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/contact">Contact us</Button>
          <TextLink href="/what-we-do">See what we do</TextLink>
        </div>

      </div>
    </section>
  );
}
