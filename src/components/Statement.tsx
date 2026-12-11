import Reveal from "./Reveal";

const lines = [
  "Map where AI fits in your workflows.",
  "Redesign work around people, agents and systems.",
  "Build the knowledge and control layer AI depends on.",
];

/** Numbered "what we do" statement, in the spirit of a studio manifesto. */
export default function Statement() {
  return (
    <section id="what-we-do" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            we do three things.
          </h2>
        </Reveal>
        <ol className="lg:col-span-3">
          {lines.map((l, i) => (
            <li key={l} className="border-t border-line last:border-b">
              <Reveal delay={i * 80}>
                <div className="flex gap-6 py-8">
                  <span className="label pt-2 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">{l}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
