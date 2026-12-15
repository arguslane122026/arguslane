import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section, { Label, SectionIntro, pad } from "@/components/Section";
import AtlasSection from "@/components/AtlasSection";
import Button from "@/components/Button";
import CtaBanner from "@/components/CtaBanner";
import { atlasLayers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "ArgusAtlas, coming soon, and Your Enterprise Atlas, the knowledge and control layer built for your company.",
};

const enterprisePoints = [
  "Built in your environment, or managed in the ArgusLane Knowledge Centre",
  "Your documents, rules and exceptions, cleaned, structured and yours to export",
  "Answers that link to their source and respect who is asking",
  "Permissions, guardrails and a log of every answer and action",
  "Tested for accuracy, refusals and data leaks before launch",
];

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        label="Platform"
        title="built to give AI a reliable source."
        description="Our platform turns your company's knowledge and rules into a governed source that AI tools and agents can trust."
      />

      <AtlasSection />

      {/* Closes the surface band that AtlasSection opens */}
      <Section tone="surface" className="pt-12! sm:pt-14! lg:pt-16!">
        <Label>Coming soon</Label>
        <p className="type-body mt-3 max-w-2xl text-ink/90">
          Your company&apos;s control centre for AI: see what it knows, what it may do and what it has done.
        </p>
        <dl className="mt-12 border-t border-line-strong/60">
          {atlasLayers.map((l) => (
            <div key={l.name} className="grid gap-2 border-b border-line-strong/60 py-6 lg:grid-cols-3 lg:gap-8">
              <dt className="flex items-baseline gap-3">
                <span className="type-title text-ink">{l.name}</span>
                <span className="text-sm text-muted">{l.optional ? "As needed" : "Standard"}</span>
              </dt>
              <dd className="type-body max-w-2xl text-muted lg:col-span-2">{l.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section hatch>
        <SectionIntro
          split
          label="Available as a service"
          title="Your Enterprise Atlas"
          description="A knowledge and control layer built around your company, kept in your environment or managed by us."
        />
        <ol className="mt-12 border-t border-line-strong/60 sm:mt-14">
          {enterprisePoints.map((p, i) => (
            <li key={p} className="flex items-baseline gap-6 border-b border-line-strong/60 py-5 sm:gap-8">
              <span className="type-label w-6 shrink-0">{pad(i)}</span>
              <span className="type-body text-ink/90">{p}</span>
            </li>
          ))}
        </ol>
        <Button href="/contact" className="mt-10">
          Contact us
        </Button>
      </Section>

      <CtaBanner />
    </>
  );
}
