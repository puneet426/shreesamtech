import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowRightUpIcon, CheckIcon, ChevronDownIcon, MapPinIcon } from "@/components/Icons";
import { EDITORIAL_BANNERS } from "@/lib/art";
import type { Project } from "@/lib/projects";
import { makeT, type Lang } from "@/lib/i18n";
import { pkg as pkgText } from "@/lib/services-hi";
import type { Package } from "@/lib/services";
import { inr } from "@/lib/site";
import { CallbackButton } from "./CallbackModal";
import { Reveal } from "./Reveal";

// Chip + serif title. Pass `muted` for the muted second line used across the site.
export function SectionHeading({
  eyebrow,
  title,
  muted,
  text,
  center = false,
  dot,
}: {
  eyebrow?: string;
  title: string;
  muted?: string;
  text?: string;
  center?: boolean;
  dot?: string;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span className="chip" style={dot ? { ["--dot" as string]: dot } : undefined}>
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-balance text-3xl leading-tight tracking-tight md:text-[2.45rem]">
        {title}
        {muted && (
          <>
            <br />
            <span className="headline-muted">{muted}</span>
          </>
        )}
      </h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  muted,
  text,
  crumb,
  children,
}: {
  eyebrow?: string;
  title: string;
  muted?: string;
  text?: string;
  crumb?: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-bg">
      <div className="hero-grid-minor pointer-events-none absolute inset-0 opacity-25 dark:opacity-15" aria-hidden="true" />
      <div className="container-x relative py-14 text-center md:py-20">
        {crumb && (
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-sm text-muted">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            {crumb.map((c, i) => (
              <span key={c.href} className="flex items-center gap-1.5">
                <ArrowRightIcon className="size-3 text-faint" />
                {i === crumb.length - 1 ? (
                  <span className="font-medium text-ink">{c.label}</span>
                ) : (
                  <Link href={c.href} className="transition hover:text-brand">
                    {c.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="chip mt-5">{eyebrow}</span>}
        <h1 className="mx-auto mt-4 max-w-4xl text-balance text-4xl leading-[1.15] tracking-tight md:text-[3.25rem]">
          {title}
          {muted && (
            <>
              <br />
              <span className="headline-muted">{muted}</span>
            </>
          )}
        </h1>
        {text && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => (
        <details key={f.q} className="group" open={i === 0}>
          <summary className="flex items-center justify-between gap-4 py-4 font-semibold text-ink transition hover:text-brand">
            <span>{f.q}</span>
            <ChevronDownIcon className="faq-icon size-4 shrink-0 text-muted transition-transform duration-200" />
          </summary>
          <p className="-mt-1 pb-5 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ProjectPoster({ p, className = "" }: { p: Project; className?: string }) {
  if (p.poster) {
    return (
      <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
        <Image
          src={p.poster}
          alt={`${p.name} website by Shreesam`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-left-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-6 ${className}`}
      style={{ background: `linear-gradient(135deg, ${p.cover.from}, ${p.cover.to})` }}
    >
      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-white/90">
          {p.cover.label}
        </span>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.cover.accent }} />
      </div>
      <div className="relative">
        <p className="font-serif text-3xl font-bold text-white md:text-4xl">{p.name}</p>
        <div className="mt-3 h-1 w-14 rounded-full" style={{ background: p.cover.accent }} />
        <p className="mt-3 text-sm text-white/80">{p.category}</p>
      </div>
    </div>
  );
}

export function ProjectCard({ p, delay = 0 }: { p: Project; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <Link
        href={`/projects/${p.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card p-1.5 transition-colors hover:border-brand/60"
      >
        <ProjectPoster p={p} className="aspect-[16/10] rounded-lg" />
        <div className="flex flex-1 flex-col p-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-pill px-2.5 py-1 font-medium text-ink">{p.category}</span>
            {p.location && (
              <span className="flex items-center gap-1 text-muted">
                <MapPinIcon className="size-3.5" />
                {p.location}
              </span>
            )}
          </div>
          <h3 className="mt-3 font-sans text-lg font-semibold text-ink transition-colors group-hover:text-brand">
            {p.name}
          </h3>
          <p className="text-sm text-muted">Client: {p.client}</p>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.summary}</p>
          <div className="mt-auto flex items-end justify-between pt-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                {p.price ? "Project value" : "Engagement"}
              </p>
              <p className="text-lg font-bold text-ink">{p.price ? inr(p.price) : p.priceNote}</p>
            </div>
            <span className="btn btn-ghost !min-h-9 text-sm">
              View project <ArrowRightUpIcon className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function PricingCard({
  pkg,
  serviceSlug,
  active = false,
  lang = "en",
}: {
  pkg: Package;
  serviceSlug: string;
  active?: boolean;
  lang?: Lang;
}) {
  const hl = pkg.highlight || active;
  const t = makeT(lang);
  const loc = pkgText(pkg, lang);
  return (
    <div
      className={`relative flex h-full flex-col rounded-xl border bg-card p-6 md:p-7 ${
        hl ? "border-brand ring-1 ring-brand/20" : "border-line"
      }`}
    >
      {(pkg.badge || active) && (
        <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-0.5 text-xs font-semibold text-white">
          {active ? t("Selected package", "चुना गया पैकेज") : loc.badge}
        </span>
      )}
      <h3 className="font-sans text-lg font-semibold text-ink">{loc.name}</h3>
      <p className="mt-1.5 text-sm text-muted">{loc.description}</p>
      <div className="mt-5">
        {loc.pricePrefix && <span className="mr-1 text-sm text-muted">{loc.pricePrefix}</span>}
        <span className="font-serif text-4xl font-bold text-ink">{inr(pkg.price)}</span>
        {loc.priceNote && <p className="mt-1 text-sm font-medium text-brand">{loc.priceNote}</p>}
      </div>
      <ul className="mt-6 space-y-2.5 text-sm text-ink">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Link
        href={`/services/${serviceSlug}?package=${encodeURIComponent(pkg.name)}#enquiry`}
        className={`btn mt-7 w-full ${hl ? "btn-primary" : "btn-ghost"}`}
      >
        {t(`Choose ${pkg.name}`, `${loc.name} चुनें`)}
      </Link>
    </div>
  );
}

export function CtaBand({
  title,
  text,
  lang = "en",
}: {
  title?: string;
  text?: string;
  lang?: Lang;
}) {
  const t = makeT(lang);
  title ??= t("Have a project in mind?", "कोई प्रोजेक्ट सोच रखा है?");
  text ??= t(
    "Tell us what you need. We reply on WhatsApp with a clear price and timeline.",
    "बताइए आपको क्या चाहिए। हम WhatsApp पर साफ़ कीमत और समय-सीमा के साथ जवाब देते हैं।"
  );
  return (
    <section className="container-x py-16">
      <div className="grid items-center gap-8 rounded-2xl border border-line bg-bg-alt p-7 md:grid-cols-[1fr_340px] md:p-10">
        <div>
          <span className="chip" style={{ ["--dot" as string]: "var(--brand)" }}>
            {t("A good place to start", "शुरुआत के लिए सही जगह")}
          </span>
          <h2 className="mt-4 text-3xl tracking-tight md:text-[2.25rem]">{title}</h2>
          <p className="mt-3 max-w-xl text-muted">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CallbackButton source="cta-band" className="btn btn-primary">
              {t("Request a callback", "कॉलबैक मंगवाएं")}
            </CallbackButton>
            <Link href="/projects" className="btn btn-ghost">
              {t("See our work", "हमारा काम देखें")} <ArrowRightUpIcon className="size-4" />
            </Link>
          </div>
        </div>
        <div className="relative hidden aspect-[3/2] overflow-hidden rounded-xl border border-line/60 bg-card md:block">
          <Image
            src={EDITORIAL_BANNERS.bigPlans}
            alt="Shreesam custom studio workbench illustration"
            fill
            sizes="340px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
