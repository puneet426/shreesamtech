import Link from "next/link";
import { Quote } from "lucide-react";
import { testimonials, type Testimonial } from "@/lib/testimonials";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="card relative h-full p-7 md:p-8">
      <Quote className="h-8 w-8 text-brand/40" />
      <blockquote className="mt-4 text-lg font-medium leading-relaxed md:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-bold text-white">
          {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </span>
        <span>
          <b className="block">{t.name}</b>
          <span className="text-sm text-muted">
            {t.project ? <Link href={`/projects/${t.project}`} className="hover:text-brand">{t.role}</Link> : t.role} · via {t.via}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="container-x py-20">
      <SectionHeading eyebrow="Client words" title="What our clients told us" center />
      <div className={`mx-auto mt-12 grid gap-6 ${testimonials.length > 1 ? "md:grid-cols-2" : "max-w-2xl"}`}>
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06}><TestimonialCard t={t} /></Reveal>
        ))}
      </div>
    </section>
  );
}
