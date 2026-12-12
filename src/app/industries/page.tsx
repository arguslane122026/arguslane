import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "AI use cases Argus Lane delivers across financial services, healthcare, retail, manufacturing, logistics, education, real estate and SaaS.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="AI expertise, tailored to your sector"
        description="Every industry has its own data, regulations and workflows. We adapt proven AI patterns to fit yours."
        backgroundVideo="/video/Industries-robo.mp4"
        videoPosition="center 25%"
      />

      <section className="bg-white py-16 sm:py-24">
        <div data-reveal-group data-stagger="0.07" className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 xl:grid-cols-4">
          {industries.map((ind) => (
            <article
              key={ind.name}
              data-spotlight
              className="group flex flex-col rounded-2xl border border-line bg-white p-7 shadow-sm shadow-primary/5 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/10"
            >
              <span
                className="h-1 w-10 rounded-full bg-gradient-to-r from-primary to-accent transition-all group-hover:w-16"
                aria-hidden="true"
              />
              <h2 className="mt-5 text-xl font-semibold text-ink">{ind.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{ind.description}</p>
              <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary">
                Example use cases
              </h3>
              <ul className="mt-3 space-y-2">
                {ind.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-2 text-sm text-ink/85">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {u}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Don't see your industry?"
        description="Our approach works across sectors. Tell us about your business and we will show you where AI fits."
      />
    </>
  );
}
