import Section, { SectionIntro, pad } from "./Section";

const steps = [
  { title: "Map", text: "Find where AI fits." },
  { title: "Redesign", text: "Rebuild work around people, agents and systems." },
  { title: "Govern", text: "Build the knowledge and control layer." },
];

/** Homepage: what we do, in three numbered steps. */
export default function WhatWeDo() {
  return (
    <Section id="what-we-do" hatch>
      <SectionIntro label="What we do" title="let's build with people in the driver's seat." />
      <ol className="mt-12 grid gap-10 border-t border-line pt-6 sm:mt-14 md:grid-cols-3 md:gap-12">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="type-label">{pad(i)}</span>
            <h3 className="type-title mt-3 text-ink">{s.title}</h3>
            <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
