import Section, { Label, SectionIntro } from "./Section";

const rows = [
  { label: "The name", text: "Argus was the hundred-eyed giant of Greek myth: full sight, and a guardian worth trusting." },
  { label: "The shift", text: "Large language models changed the interface to software. Work can now be described in plain language." },
  { label: "Two approaches", text: "Bolt AI onto existing work, or rebuild work around AI. We focus on the second: AI-native." },
  { label: "The framework", text: "Language models are becoming a shared enterprise layer, as databases and cloud platforms were before them." },
  { label: "Owned knowledge", text: "A model needs your rules, and everything it does should be logged. That is where ArgusAtlas comes in." },
];

/** Homepage: who we are, as labelled rows. */
export default function WhoWeAre() {
  return (
    <Section id="who-we-are" tone="surface">
      <SectionIntro label="Who we are" title="full sight, and a guardian worth trusting." />
      <dl className="mt-14 border-t border-line-strong/60">
        {rows.map((r) => (
          <div key={r.label} className="grid gap-2 border-b border-line-strong/60 py-7 sm:py-8 lg:grid-cols-3 lg:gap-8">
            <dt>
              <Label>{r.label}</Label>
            </dt>
            <dd className="type-body max-w-2xl text-ink/90 lg:col-span-2">{r.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
