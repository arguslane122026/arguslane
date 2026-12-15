import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section, { Label, SectionIntro, pad } from "@/components/Section";
import WhyUs from "@/components/WhyUs";
import CtaBanner from "@/components/CtaBanner";
import { principles, roiSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Who we are",
  description:
    "ArgusLane helps businesses of every size put AI to work the right way, and keep it working.",
};

const story = [
  {
    label: "The name",
    text: "In Greek myth, Argus was a watchful giant with a hundred eyes who never missed a detail. We took his name for what enterprises need from AI: full sight, and someone trustworthy at the gate.",
  },
  {
    label: "Why we exist",
    text: "Today, every company is being told to use AI. Few are shown how. We sit beside your teams, find where AI makes a real difference, and make sure it is used safely and well.",
  },
  {
    label: "Our promise",
    text: "Know where AI fits, decide with evidence, and keep people in the loop.",
  },
];

export default function WhoWeArePage() {
  return (
    <>
      <PageHeader
        label="Who we are"
        title="a partner that sees the whole picture."
        description="We help businesses of every size put AI to work the right way, and keep it working."
      />

      <Section tone="surface">
        <SectionIntro label="Our story" title="full sight, and a guardian worth trusting." />
        <dl className="mt-14 border-t border-line-strong/60">
          {story.map((r) => (
            <div key={r.label} className="grid gap-2 border-b border-line-strong/60 py-7 sm:py-8 lg:grid-cols-3 lg:gap-8">
              <dt>
                <Label>{r.label}</Label>
              </dt>
              <dd className="type-body max-w-2xl text-ink/90 lg:col-span-2">{r.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section hatch>
        <SectionIntro
          split
          label="Value"
          title="AI that earns its place."
          description="Adopting AI is easy. Getting real value from it is not. We make sure every step moves your business forward."
        />
        <ol className="mt-12 border-t border-line-strong/60 sm:mt-14">
          {roiSteps.map((r, i) => (
            <li key={r.label} className="grid gap-2 border-b border-line-strong/60 py-6 lg:grid-cols-3 lg:gap-8">
              <p className="flex items-baseline gap-6">
                <span className="type-label w-6 shrink-0">{pad(i)}</span>
                <span className="type-title text-ink">{r.label}</span>
              </p>
              <p className="type-body max-w-2xl text-muted lg:col-span-2">{r.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <WhyUs long />

      <Section hatch>
        <SectionIntro label="Our approach" title="how we think about AI." />
        <ul className="mt-12 grid gap-10 border-t border-line pt-6 sm:mt-14 md:grid-cols-3 md:gap-12">
          {principles.map((p, i) => (
            <li key={p.title}>
              <span className="type-label">{pad(i)}</span>
              <h3 className="type-title mt-3 text-ink">{p.title}</h3>
              <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title="let's find where AI fits."
        description="Every business is different. Tell us about yours and we will show you what AI can do for it."
      />
    </>
  );
}
