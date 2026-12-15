/**
 * Banner at the top of every inner page.
 * Pass `backgroundVideo` (a path in /public) for a looping video behind the text.
 * `videoPosition` sets which part of the video stays in view (CSS object-position).
 */
export default function PageHeader({
  title,
  description,
  backgroundVideo,
}: {
  title: string;
  description: string;
  backgroundVideo?: string;
  videoPosition?: string; // unused: backgrounds are static now
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-background ${
        backgroundVideo
          ? "flex min-h-[60svh] items-center pb-16 pt-28 sm:pt-32"
          : "pb-16 pt-32 sm:pb-24 sm:pt-44"
      }`}
    >

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <h1 data-enter className="font-display max-w-5xl text-5xl leading-[1] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p data-enter style={{ "--enter-i": 1 } as React.CSSProperties} className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
          {description}
        </p>
      </div>
    </section>
  );
}
