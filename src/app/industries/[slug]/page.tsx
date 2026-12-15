import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import { allServiceAreas, areaSlug, industries } from "@/lib/content";

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  return ind ? { title: ind.name, description: ind.description } : {};
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  const related = ind.relatedAreas
    .map((t) => allServiceAreas.find((a) => a.title === t))
    .filter((a) => a !== undefined);
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHeader title={ind.name} description={ind.description} />

      <section className="bg-background pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
            {ind.subsectors.map((s) => (
              <li key={s} className="bg-background p-7 sm:p-8">
                <span className="block h-0.5 w-10 bg-accent" aria-hidden="true" />
                <p className="font-display mt-6 text-xl text-ink">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Where AI gets stuck</h2>
            <p className="mt-3 text-muted">Common challenges in this sector.</p>
          </div>
          <ol className="border-t border-line lg:col-span-8">
            {ind.challenges.map((c, i) => (
              <li key={c} className="flex gap-6 border-b border-line py-6">
                <span className="pt-1 text-xs font-semibold tracking-[0.16em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg text-ink">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">How we help</h2>
          <Reveal>
            <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
              {related.map((a) => (
                <Link
                  key={a.title}
                  href={`/what-we-do#${areaSlug(a.title)}`}
                  className="group flex h-full flex-col bg-background p-7 transition-colors hover:bg-surface sm:p-8"
                >
                  <span className="h-0.5 w-10 bg-accent" aria-hidden="true" />
                  <h3 className="font-display mt-6 text-2xl text-ink">{a.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.fix}</p>
                  <span className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Find out more <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-2xl text-ink">Explore other industries</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="text-sm text-muted transition hover:text-accent">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
