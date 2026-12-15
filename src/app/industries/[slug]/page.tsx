import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import Section, { SectionIntro, pad } from "@/components/Section";
import CtaBanner from "@/components/CtaBanner";
import { allServiceAreas, areaSlug, industries } from "@/lib/content";

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  return ind ? { title: ind.name, description: ind.description } : {};
}

/**
 * The slug is read inside <Suspense> so client navigations between industries stay
 * instant (Cache Components). Every slug is prerendered, so the fallback rarely shows.
 */
export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={<section className="min-h-[60svh] bg-background" aria-busy="true" />}>
      <Industry params={params} />
    </Suspense>
  );
}

async function Industry({ params }: { params: PageProps<"/industries/[slug]">["params"] }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  const related = ind.relatedAreas
    .map((t) => allServiceAreas.find((a) => a.title === t))
    .filter((a) => a !== undefined);
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHeader label="Industries" title={ind.name} description={ind.description} />

      <section className="bg-background pb-16 sm:pb-20">
        <ul className="shell flex flex-wrap gap-x-6 gap-y-3" aria-label="Sectors">
          {ind.subsectors.map((s) => (
            <li key={s} className="flex items-center gap-2.5 text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </section>

      <Section tone="surface">
        <SectionIntro label="Common challenges" title="where AI gets stuck." />
        <ol className="mt-12 border-t border-line-strong/60 sm:mt-14">
          {ind.challenges.map((c, i) => (
            <li key={c} className="flex items-baseline gap-6 border-b border-line-strong/60 py-6 sm:gap-8">
              <span className="type-label w-6 shrink-0">{pad(i)}</span>
              <span className="type-body text-ink/90">{c}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section hatch>
        <SectionIntro label="What we do" title="how we help." />
        <ul className="mt-12 grid gap-10 border-t border-line-strong/60 pt-6 sm:mt-14 md:grid-cols-3 md:gap-12">
          {related.map((a) => (
            <li key={a.title}>
              <Link href={`/what-we-do#${areaSlug(a.title)}`} className="group flex h-full flex-col">
                <h3 className="type-title text-ink transition-colors group-hover:text-accent">{a.title}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{a.fix}</p>
                <span className="mt-6 text-[0.9375rem] font-medium text-accent group-hover:underline group-hover:underline-offset-4">
                  Find out more
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" className="py-14! sm:py-16!">
        <p className="type-label">Explore other industries</p>
        <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/industries/${o.slug}`} className="text-[0.9375rem] text-ink transition-colors hover:text-accent">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
