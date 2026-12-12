import OutlineButton from "./OutlineButton";
import TextLink from "./TextLink";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-background"
    >

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8 lg:pt-36">
        <h1 className="font-display max-w-5xl text-[2.9rem] leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-[5.5rem]">
          clarity before commitment.
        </h1>

        {/* <p className="mt-2 pl-2 text-xl font-medium text-accent sm:pl-2 sm:text-2xl">
          Intelligence you can trust
        </p> */}

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Turn AI ambition into work that runs, with a partner that maps the
          path, proves the value and keeps your people in control.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <OutlineButton href="/contact">Contact us</OutlineButton>
          <TextLink href="/what-we-do" className="self-center">See what we do</TextLink>
        </div>

      </div>

    </section>
  );
}
