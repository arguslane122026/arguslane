import Link from "next/link";
import LoopVideo from "./LoopVideo";

const highlights = [
  "Strategy to production",
  "Vendor-neutral expertise",
  "Secure & responsible AI",
];

export default function Hero() {
  return (
    <section
      id="top"
      data-glow-area
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-surface"
    >
      <div data-scroll-zoom className="absolute inset-0">
        <LoopVideo src="/video/hero-section.mp4" />
      </div>

      {/* Light overlays keep dark text readable while the video shows through */}
      <div className="absolute inset-0 bg-white/45" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-white/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/15 mix-blend-multiply"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent"
        aria-hidden="true"
      />
      <div
        data-glow
        className="bg-gradient-to-br from-accent/25 to-primary/20"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-28 sm:px-8 md:pb-32 lg:pt-32">
        <div data-hero-content className="max-w-3xl">
          <h1 data-enter className="text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-7xl">
            See further with{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              intelligent AI
            </span>{" "}
            built for your business.
          </h1>

          <p
            data-enter
            style={{ "--enter-i": 1 } as React.CSSProperties}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg lg:text-xl">
            Argus Lane helps organisations plan, build and scale AI solutions
            that deliver measurable results, from generative AI and autonomous
            agents to machine learning and data platforms.
          </p>

          <div
            data-enter
            style={{ "--enter-i": 2 } as React.CSSProperties}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact"
              data-magnetic
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-[color,background-color,border-color,box-shadow] duration-300 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
            >
              Start your AI journey
            </Link>
            <Link
              href="/services"
              data-magnetic
              className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-white/70 px-7 py-3.5 text-base font-semibold text-primary backdrop-blur transition-[color,background-color,border-color,box-shadow] duration-300 hover:border-primary hover:bg-white"
            >
              Explore services
            </Link>
          </div>

          <ul
            data-enter
            style={{ "--enter-i": 3 } as React.CSSProperties}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink/75">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <svg viewBox="0 0 20 20" className="h-4 w-4 text-accent" fill="currentColor" aria-hidden="true">
                  <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" />
                </svg>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-widest text-primary/60 hover:text-primary md:flex"
        aria-label="Scroll to services"
      >
        Scroll
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-primary/60 to-transparent" />
      </a>
    </section>
  );
}
