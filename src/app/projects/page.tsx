import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { CtaBand, PageHero, ProjectCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Client websites built by Shreesam: 3D real estate, coaching institutes, artist booking and portfolios.",
};

export default function ProjectsPage() {
  const groups = services
    .map((s) => ({ s, items: projects.filter((p) => p.service === s.slug) }))
    .filter((g) => g.items.length);

  return (
    <>
      <PageHero eyebrow="Our work" title="Client projects, prices and what we delivered" text="Every card shows the real client, what we charged and the features we built.">
        <div className="mt-8 flex flex-wrap gap-2">
          {groups.map(({ s, items }) => (
            <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium hover:border-brand">
              {s.name} <span className="text-muted">({items.length})</span>
            </a>
          ))}
        </div>
      </PageHero>

      <div className="container-x space-y-16 py-16">
        {groups.map(({ s, items }) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-24">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-bold md:text-3xl">{s.name}</h2>
              <Link href={`/services/${s.slug}`} className="text-sm font-semibold text-brand">See packages · {s.priceLabel} →</Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => <ProjectCard key={p.slug} p={p} delay={i * 0.05} />)}
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
