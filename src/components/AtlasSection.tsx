import OutlineButton from "./OutlineButton";
import ArgusName from "./ArgusName";
import Reveal from "./Reveal";
import { atlasLayers, atlasStages } from "@/lib/content";

const facts = [
  { v: String(atlasLayers.length), l: "Layers" },
  { v: String(atlasStages.length), l: "Delivery stages" },
  { v: "2", l: "Hosting options" },
];

const proof = [
  "Answers carry source links",
  "Permissions, guardrails and audit trail switched on",
  "Downloadable knowledge base export",
  "Evaluated for accuracy, refusals and data leaks",
];

/** Showcase for ArgusAtlas: the knowledge and control layer, also offered as a service. */
export default function AtlasSection() {
  return (
    <section id="atlas" className="relative border-t border-line bg-background py-24 sm:py-32">

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            <ArgusName suffix="Atlas" />
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Give AI tools and agents one trusted source of company knowledge,
            with the controls to govern it. Hosted by you, or managed by us.
          </p>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
            {facts.map((f) => (
              <div key={f.l}>
                <dt className="label text-muted">{f.l}</dt>
                <dd className="font-display mt-2 text-4xl text-ink sm:text-5xl">{f.v}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-10 space-y-3">
            {proof.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-ink/85">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                {p}
              </li>
            ))}
          </ul>

          <OutlineButton href="/contact" className="mt-12">
            Contact us
          </OutlineButton>
        </Reveal>

        {/* Four stacked layers */}
        <div className="space-y-4">
          {atlasLayers.map((l, i) => (
            <Reveal key={l.name} delay={i * 90}>
              <div
                className="slab rounded-sm p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl text-ink">{l.name}</h3>
                  <span className="label rounded-full border border-line px-3 py-1 text-muted">
                    {l.optional ? "As needed" : "Standard"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{l.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
