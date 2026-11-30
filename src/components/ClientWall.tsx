import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowRightUpIcon, MapPinIcon } from "@/components/Icons";
import { ProjectPoster } from "@/components/ui";
import { makeT, type Lang } from "@/lib/i18n";
import { projects, type Project } from "@/lib/projects";
import { inr } from "@/lib/site";
import { testimonialFor, testimonials, type Testimonial } from "@/lib/testimonials";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * Every paying client, with their own words where we have them.
 * One real quote is featured large; everyone else gets a card that shows what we
 * built, the price and a link to the live site, so visitors can check for themselves.
 */
export function ClientWall({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const clients = projects.filter((p) => p.price);
  const featuredQuote = testimonials.find((q) => q.project && clients.some((p) => p.slug === q.project));
  const featured = featuredQuote ? clients.find((p) => p.slug === featuredQuote.project) : undefined;
  const rest = clients.filter((p) => p.slug !== featured?.slug);
  const cities = new Set(clients.map((p) => p.location).filter(Boolean)).size;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="chip" style={{ ["--dot" as string]: "var(--brand)" }}>
            {t("Our clients", "हमारे क्लाइंट्स")}
          </span>
          <h2 className="mt-4 text-3xl leading-tight tracking-tight md:text-[2.45rem]">
            {t("Ask the people", "जिनके लिए बनाया,")}
            <br />
            <span className="headline-muted">{t("we built for.", "उन्हीं से सुनिए।")}</span>
          </h2>
          <p className="mt-3 max-w-lg text-muted">
            {t(
              "Every client below is real, with the price they paid. Open their sites and judge the work yourself.",
              "नीचे हर क्लाइंट असली है, उनकी दी हुई कीमत के साथ। उनकी साइट खोलिए और काम ख़ुद परखिए।"
            )}
          </p>
        </div>
        <dl className="flex gap-8">
          <div>
            <dt className="text-xs font-medium text-muted">{t("Paying clients", "पेड क्लाइंट्स")}</dt>
            <dd className="font-serif text-3xl font-bold text-ink">{clients.length}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">{t("Cities", "शहर")}</dt>
            <dd className="font-serif text-3xl font-bold text-ink">{cities}</dd>
          </div>
        </dl>
      </div>

      {featured && featuredQuote && <FeaturedStory p={featured} q={featuredQuote} lang={lang} />}

      <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {rest.map((p) => (
          <li key={p.slug}>
            <ClientCard p={p} q={testimonialFor(p.slug)} lang={lang} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeaturedStory({ p, q, lang }: { p: Project; q: Testimonial; lang: Lang }) {
  const t = makeT(lang);
  return (
    <figure className="mt-10 grid overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e14] text-white md:grid-cols-[1fr_1.15fr]">
      <Link href={`/projects/${p.slug}`} className="group relative block min-h-[240px]">
        {p.poster ? (
          <Image
            src={p.poster}
            alt={`${p.name} website`}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover object-left-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectPoster p={p} className="absolute inset-0" />
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold">
          {p.name}
        </span>
      </Link>

      <div className="flex flex-col justify-between gap-8 p-7 md:p-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
            {t(`Sent on ${q.via}`, `${q.via} पर भेजा गया`)}
          </span>
          <blockquote className="mt-6 font-serif text-2xl leading-snug md:text-[1.9rem]">
            &ldquo;{q.quote}&rdquo;
          </blockquote>
        </div>

        <div>
          <figcaption className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand font-serif text-lg font-bold">
              {initials(q.name)}
            </span>
            <span>
              <strong className="block">{q.name}</strong>
              <span className="text-sm text-white/65">{q.role}</span>
            </span>
          </figcaption>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-sm">
            <span className="text-white/65">
              {p.category}
              {p.price ? ` · ${inr(p.price)}` : ""}
            </span>
            <Link href={`/projects/${p.slug}`} className="inline-flex items-center gap-1 font-semibold hover:text-sky-300">
              {t("Case study", "केस स्टडी")} <ArrowRightIcon className="size-3.5" />
            </Link>
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold hover:text-sky-300"
              >
                {t("Open live site", "लाइव साइट खोलें")} <ArrowRightUpIcon className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}

function ClientCard({ p, q, lang }: { p: Project; q?: Testimonial; lang: Lang }) {
  const t = makeT(lang);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition hover:border-brand/50">
      <Link href={`/projects/${p.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <ProjectPoster p={p} className="aspect-[16/10]" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="font-medium text-ink">{p.category}</span>
          {p.location && (
            <span className="inline-flex items-center gap-1">
              <MapPinIcon className="size-3" /> {p.location}
            </span>
          )}
        </div>

        <h3 className="mt-2 font-sans text-lg font-semibold leading-snug text-ink">
          <Link href={`/projects/${p.slug}`} className="hover:text-brand">
            {p.name}
          </Link>
        </h3>
        <p className="text-sm text-muted">{p.client}</p>

        {q ? (
          <blockquote className="mt-4 border-l-2 border-brand pl-3 text-[0.95rem] leading-relaxed text-ink">
            &ldquo;{q.quote}&rdquo;
            <footer className="mt-1.5 text-xs text-muted">
              {q.name} · {t(`via ${q.via}`, `${q.via} से`)}
            </footer>
          </blockquote>
        ) : (
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{p.summary}</p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
          <span className="font-serif text-lg font-bold text-ink">{p.price ? inr(p.price) : ""}</span>
          {p.live ? (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand hover:text-brand-strong"
            >
              {t("Live site", "लाइव साइट")} <ArrowRightUpIcon className="size-3.5" />
            </a>
          ) : (
            <Link
              href={`/projects/${p.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-brand hover:text-brand-strong"
            >
              {t("See the build", "काम देखें")} <ArrowRightIcon className="size-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
