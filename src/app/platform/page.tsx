import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import OutlineButton from "@/components/OutlineButton";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import ArgusName from "@/components/ArgusName";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "ArgusAtlas, coming soon, and Your Enterprise Atlas, the knowledge and control layer built for your company.",
};

const listings = [
  {
    name: "ArgusAtlas",
    suffix: "Atlas" as string | null,
    status: "Coming soon",
    description:
      "Your company's control centre for AI: see what it knows, what it may do and what it has done.",
    points: [] as string[],
    cta: null as string | null,
  },
  {
    name: "Your Enterprise Atlas",
    suffix: null as string | null,
    // status: "Available as a service",
    description:
      "A knowledge and control layer built around your company, kept in your environment or managed by us.",
    points: [
      "Built in your environment, or managed in the ArgusLane Knowledge Centre",
      "Your documents, rules and exceptions, cleaned, structured and yours to export",
      "Answers that link to their source and respect who is asking",
      "Permissions, guardrails and a log of every answer and action",
      "Tested for accuracy, refusals and data leaks before launch",
    ],
    cta: "Contact us",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        title="built to give AI a reliable source."
        description="Our platform turns your company's knowledge and rules into a governed source that AI tools and agents can trust."
      />

      <section className="bg-background pb-24 sm:pb-32">
        <ul className="mx-auto max-w-7xl border-t border-line px-5 sm:px-8">
          {listings.map((l, i) => (
            <li key={l.name} className="border-b border-line">
              <Reveal delay={i * 80}>
                <article className="grid gap-8 py-12 lg:grid-cols-12">
                  <p className="label text-muted lg:col-span-1">{String(i + 1).padStart(2, "0")}</p>
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-4">
                      <h2 className="font-display text-4xl text-ink sm:text-5xl">
                        {l.suffix ? <ArgusName suffix={l.suffix} /> : l.name}
                      </h2>
                      {l.status && (
                        <span className="label rounded-full border border-line px-3 py-1 text-accent">
                          {l.status}
                        </span>
                      )}
                    </div>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                      {l.description}
                    </p>
                    {l.cta && (
                      <OutlineButton href="/contact" className="mt-8">
                        {l.cta}
                      </OutlineButton>
                    )}
                  </div>
                  {l.points.length > 0 && (
                    <ul className="space-y-4 lg:col-span-5">
                      {l.points.map((p) => (
                        <li key={p} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner />
    </>
  );
}
