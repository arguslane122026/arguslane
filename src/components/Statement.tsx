import Reveal from "./Reveal";
import TextLink from "./TextLink";

const lines = [
  { label: "Map", text: "We find where AI fits in your workflows, so you invest where it pays off." },
  { label: "Redesign", text: "We rebuild work around people, agents and systems, so AI changes how work gets done." },
  { label: "Govern", text: "We build the knowledge and control layer your AI works from, so it stays accurate and accountable." },
];

/** Numbered "what we do" statement, in the spirit of a studio manifesto. */
export default function Statement() {
  return (
    <section id="what-we-do" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            How we help
          </h2>
          <TextLink href="/what-we-do#how-we-work" className="mt-8">See how we work</TextLink>
        </Reveal>
        <ol className="lg:col-span-3">
          {lines.map((l, i) => (
            <li key={l.label} className="border-t border-line last:border-b">
              <Reveal delay={i * 80}>
                <div className="flex gap-6 py-8">
                  <span className="label pt-2 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">
                    <span className="font-semibold text-accent">{l.label}</span> – {l.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
