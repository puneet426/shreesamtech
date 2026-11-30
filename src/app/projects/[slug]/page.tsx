import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MapPin, UserRound } from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import { getService } from "@/lib/services";
import { inr } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { CtaBand, ProjectCard, ProjectPoster } from "@/components/ui";
import { TestimonialCard } from "@/components/Testimonials";
import { testimonials } from "@/lib/testimonials";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.name} · ${p.category}`, description: p.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const service = getService(p.service)!;
  const more = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="hero-glow border-b border-line">
        <div className="container-x py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/projects" className="hover:text-brand">Our work</Link> <span className="mx-1.5">/</span> <span className="text-ink">{p.name}</span>
          </nav>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">{p.category}</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">{p.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-muted">{p.summary}</p>
            </div>
            <aside className="card p-6">
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3"><UserRound className="mt-0.5 h-4 w-4 text-brand" /><div><dt className="text-muted">Client</dt><dd className="font-semibold">{p.client}</dd></div></div>
                {p.location && <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand" /><div><dt className="text-muted">Location</dt><dd className="font-semibold">{p.location}</dd></div></div>}
                <div className="border-t border-line pt-4">
                  {p.price ? (
                    <>
                      <dt className="text-muted">Project value</dt>
                      <dd className="text-3xl font-extrabold">{inr(p.price)}</dd>
                      {p.priceNote && <dd className="mt-1 text-brand">{p.priceNote}</dd>}
                    </>
                  ) : (
                    <dd className="font-semibold text-brand">{p.priceNote}</dd>
                  )}
                </div>
              </dl>
              <div className="mt-6 grid gap-2.5">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Visit live site <ArrowUpRight className="h-4 w-4" /></a>
                )}
                <Link href={`/services/${service.slug}#enquiry`} className="btn btn-ghost">Get a site like this</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <Reveal>
          <div className="group overflow-hidden rounded-2xl border border-line bg-card">
            <ProjectPoster p={p} className="aspect-[16/10] md:aspect-[16/8]" />
          </div>
        </Reveal>
      </section>

      <section className="container-x pb-20">
        <h2 className="text-2xl font-bold md:text-3xl">What we built</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {p.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.04}>
              <div className="card flex h-full gap-4 p-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><Check className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {testimonials.filter((t) => t.project === p.slug).map((t) => (
        <section key={t.name} className="container-x max-w-3xl pb-20"><TestimonialCard t={t} /></section>
      ))}

      <section className="border-t border-line bg-surface py-20">
        <div className="container-x">
          <h2 className="text-2xl font-bold md:text-3xl">More of our work</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((x, i) => <ProjectCard key={x.slug} p={x} delay={i * 0.05} />)}
          </div>
        </div>
      </section>
      <CtaBand title={`Want a site like ${p.name}?`} />
    </>
  );
}
