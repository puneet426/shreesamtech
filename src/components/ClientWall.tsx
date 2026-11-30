import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowRightUpIcon, MapPinIcon } from "@/components/Icons";
import { ProjectPoster } from "@/components/ui";
import { makeT, type Lang } from "@/lib/i18n";
import { projects, type Project } from "@/lib/projects";
import { testimonialFor, type Testimonial } from "@/lib/testimonials";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * Every paying client on one moving strip. A client who sent us a message gets a
 * review card with their exact words; everyone else gets a card showing what we
 * built and what they paid, until their own words arrive in testimonials.ts.
 */
export function ClientWall({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  // Clients with their own words first, so the strip opens on a real review.
  const clients = projects
    .filter((p) => p.price)
    .sort((a, b) => Number(!!testimonialFor(b.slug)) - Number(!!testimonialFor(a.slug)));
  const cities = new Set(clients.map((p) => p.location).filter(Boolean)).size;

  const cards = (copy: number) =>
    clients.map((p) => {
      const q = testimonialFor(p.slug);
      return (
        <li key={`${copy}-${p.slug}`} className="w-[280px] shrink-0 sm:w-[320px]">
          <PosterTile p={p} q={q} lang={lang} />
        </li>
      );
    });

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
              "Every client below is real. Open their sites and judge the work yourself.",
              "नीचे हर क्लाइंट असली है। उनकी साइट खोलिए और काम ख़ुद परखिए।"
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

      {/* Moving strip. Pauses on hover/focus, stops for reduced motion. */}
      <div
        className="marquee-pause marquee-track no-scrollbar relative mt-10 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]"
        aria-label={t("Client reviews and projects", "क्लाइंट रिव्यू और प्रोजेक्ट")}
      >
        <ul className="animate-marquee flex w-max gap-5 pr-5 [animation-duration:55s]">
          {cards(0)}
          {/* second copy makes the loop seamless; hidden from screen readers */}
          <li className="contents" aria-hidden="true">
            <ul className="contents" inert>
              {cards(1)}
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5 text-[#F5A623]" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`size-4 ${i < n ? "" : "opacity-25"}`} fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * A client as a poster: their own site fills the tile, with a navy scrim. If they
 * sent us a message, their exact words sit on the poster; otherwise it says what
 * we built for them.
 */
function PosterTile({ p, q, lang }: { p: Project; q?: Testimonial; lang: Lang }) {
  const t = makeT(lang);
  return (
    <figure className="group relative isolate flex h-[420px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#071345] text-white shadow-[0_18px_40px_-24px_rgba(7,19,69,0.9)]">
      {p.poster ? (
        <Image
          src={p.poster}
          alt=""
          fill
          sizes="320px"
          className="-z-10 object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <ProjectPoster p={p} className="absolute inset-0 -z-10" />
      )}
      {/* scrim: clear at the top so the poster reads, solid navy where the words sit */}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,19,69,0.05)_0%,rgba(7,19,69,0.35)_38%,rgba(7,19,69,0.92)_62%,#071345_100%)]"
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3 p-4">
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#071345]">{p.category}</span>
        {p.location && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#071345]/70 px-2.5 py-1 text-[11px] font-medium text-white">
            <MapPinIcon className="size-3" /> {p.location}
          </span>
        )}
      </div>

      <div className="mt-auto p-5">
        {q ? (
          <>
            <div className="flex items-center justify-between">
              {q.rating ? (
                <Stars n={q.rating} />
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/75">
                  <span className="size-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                  {t(`Sent on ${q.via}`, `${q.via} पर भेजा गया`)}
                  {q.sample && (
                    <span className="ml-1 rounded bg-[#F5A623] px-1.5 py-px text-[10px] font-bold uppercase text-[#071345]">
                      Sample
                    </span>
                  )}
                </span>
              )}
              <span className="font-serif text-5xl leading-[0.6] text-[#F5A623]" aria-hidden="true">
                &ldquo;
              </span>
            </div>
            <blockquote className="mt-3 line-clamp-4 font-serif text-[1.05rem] leading-snug">{q.quote}</blockquote>
            <figcaption className="mt-4 flex items-center gap-3 border-t border-white/15 pt-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F5A623] text-sm font-bold text-[#071345]">
                {initials(q.name)}
              </span>
              <span className="min-w-0 leading-tight">
                <strong className="block truncate text-sm">{q.name}</strong>
                <span className="block truncate text-xs text-white/65">{q.role}</span>
              </span>
            </figcaption>
          </>
        ) : (
          <>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5A623]">{t("Built for", "इनके लिए बनाया")}</p>
            <figcaption className="mt-1.5 font-serif text-[1.55rem] font-bold leading-tight">{p.client}</figcaption>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/75">{p.summary}</p>
          </>
        )}
        <div className="mt-4 flex gap-4 text-sm font-semibold">
          <Link href={`/projects/${p.slug}`} className="inline-flex items-center gap-1 text-[#9fd4ff] hover:text-white">
            {t("See the build", "काम देखें")} <ArrowRightIcon className="size-3.5" />
          </Link>
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/80 hover:text-white"
            >
              {t("Live site", "लाइव साइट")} <ArrowRightUpIcon className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </figure>
  );
}
