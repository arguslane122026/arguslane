import CountUp from "./CountUp";
import Section, { SectionIntro, pad } from "./Section";
import { atlasLayers, atlasStages } from "@/lib/content";

// "Prepare once" is our own groundwork before an engagement, not a stage clients go through.
const deliveryStages = atlasStages.filter((s) => s.stage !== "Prepare once");

const facts = [
  { v: atlasLayers.length, l: "layers" },
  { v: deliveryStages.length, l: "delivery stages" },
  { v: 2, l: "hosting options" },
];

const proof = ["Source links", "Permissions", "Logging", "Testing", "Export"];

/** Showcase for ArgusAtlas: its four layers, key numbers and safeguards. */
export default function AtlasSection() {
  return (
    <Section id="atlas" tone="surface" hatch className="pb-0! sm:pb-0! lg:pb-0!">
      <SectionIntro
        split
        label="Platform"
        title="ArgusAtlas"
        description="One trusted source of company knowledge, with governance controls. Hosted by you, or managed by ArgusLane."
      />

      <ol className="mt-12 border-t border-line-strong/60 sm:mt-14">
        {atlasLayers.map((l, i) => (
          <li key={l.name} className="flex items-baseline gap-6 border-b border-line-strong/60 py-5 sm:gap-8">
            <span className="type-label w-6 shrink-0">{pad(i)}</span>
            <h3 className="type-title text-ink">{l.name}</h3>
          </li>
        ))}
      </ol>

      <dl className="mt-12 grid grid-cols-3 gap-6">
        {facts.map((f, i) => (
          <div key={f.l} className="flex flex-col-reverse">
            <dt className="mt-3 text-sm text-muted">{f.l}</dt>
            <dd className="text-5xl font-normal leading-none tracking-[-0.03em] text-ink sm:text-6xl">
              <CountUp value={f.v} index={i} />
            </dd>
          </div>
        ))}
      </dl>

      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3" aria-label="Safeguards">
        {proof.map((p) => (
          <li key={p} className="flex items-center gap-2.5 text-sm text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
    </Section>
  );
}
