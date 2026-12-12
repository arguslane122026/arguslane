import LoopVideo from "./LoopVideo";

/**
 * Banner at the top of every inner page.
 * Pass `backgroundVideo` (a path in /public) to play a looping video behind the
 * text, styled like the home page hero.
 * `videoPosition` sets which part of the video stays in view when it is cropped
 * (CSS object-position, e.g. "center 30%"; a lower % shows more of the top).
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  backgroundVideo,
  videoPosition = "center",
}: {
  eyebrow: string;
  title: string;
  description: string;
  backgroundVideo?: string;
  videoPosition?: string;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-surface ${
        backgroundVideo
          ? "flex min-h-[60svh] items-center pb-16 pt-28 sm:pt-32"
          : "pb-16 pt-32 sm:pb-20 sm:pt-40"
      }`}
    >
      {backgroundVideo ? (
        <>
          {/* Full-bleed background video across the whole banner */}
          <div data-scroll-zoom className="absolute inset-0 -z-10">
            <LoopVideo
              src={backgroundVideo}
              style={{ objectPosition: videoPosition }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          {/* Light overlays keep dark text readable while the video shows through */}
          <div className="absolute inset-0 -z-10 bg-white/45" aria-hidden="true" />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/75 to-white/10"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/15 mix-blend-multiply"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-white to-transparent"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div
            className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
            aria-hidden="true"
          />
        </>
      )}

      <div data-hero-content className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p data-enter className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
        <h1
          data-enter
          style={{ "--enter-i": 1 } as React.CSSProperties}
          className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <span
          data-reveal-rule
          className="mt-6 block h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent"
          aria-hidden="true"
        />
        <p
          data-enter
          style={{ "--enter-i": 2 } as React.CSSProperties}
          className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg lg:text-xl">
          {description}
        </p>
      </div>
    </section>
  );
}
