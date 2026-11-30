import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, ProjectCard } from "@/components/ui";
import { getT } from "@/lib/i18n-server";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { svc } from "@/lib/services-hi";
import { inr } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Client websites built by Shreesam: 3D real estate, coaching institutes, artist booking and portfolios.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { lang, t } = await getT();
  const active = (await searchParams).service;
  const withWork = services.filter((s) => projects.some((p) => p.service === s.slug));
  const shown = active ? projects.filter((p) => p.service === active) : projects;
  // Projects with a real screenshot first, so the gallery opens on actual work.
  const ordered = [...shown].sort((a, b) => Number(!!b.poster) - Number(!!a.poster));
  const paid = projects.filter((p) => p.price);
  const total = paid.reduce((sum, p) => sum + (p.price ?? 0), 0);

  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      on ? "border-ink bg-ink text-bg" : "border-line bg-card text-ink hover:border-brand"
    }`;

  return (
    <>
      <PageHero
        eyebrow={t("Our work", "हमारा काम")}
        title={t("Client projects, prices and what we delivered", "क्लाइंट प्रोजेक्ट, कीमतें और हमने क्या बनाया")}
        text={t(
          "Every card shows the real client, what we charged and the features we built.",
          "हर कार्ड में असली क्लाइंट, हमारी ली गई कीमत और बनाए गए फ़ीचर दिखते हैं।"
        )}
      >
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <dt className="text-xs font-medium text-muted">{t("Projects", "प्रोजेक्ट")}</dt>
            <dd className="font-serif text-3xl font-bold text-ink">{projects.length}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">{t("Paying clients", "पेड क्लाइंट्स")}</dt>
            <dd className="font-serif text-3xl font-bold text-ink">{paid.length}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">{t("Billed in total", "कुल बिलिंग")}</dt>
            <dd className="font-serif text-3xl font-bold text-ink">{inr(total)}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="container-x py-12 md:py-16">
        <nav aria-label={t("Filter projects", "प्रोजेक्ट फ़िल्टर करें")} className="flex flex-wrap gap-2">
          <Link href="/projects" scroll={false} aria-current={!active ? "page" : undefined} className={chip(!active)}>
            {t("All work", "सारा काम")} <span className="opacity-60">({projects.length})</span>
          </Link>
          {withWork.map((s) => {
            const count = projects.filter((p) => p.service === s.slug).length;
            const on = active === s.slug;
            return (
              <Link
                key={s.slug}
                href={`/projects?service=${s.slug}`}
                scroll={false}
                aria-current={on ? "page" : undefined}
                className={chip(on)}
              >
                {svc(s, lang).tab} <span className="opacity-60">({count})</span>
              </Link>
            );
          })}
        </nav>

        {ordered.length ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ordered.map((p, i) => (
              <ProjectCard key={p.slug} p={p} delay={Math.min(i, 5) * 0.05} />
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-xl border border-line bg-bg-alt p-6 text-muted">
            {t("No projects in this category yet.", "इस श्रेणी में अभी कोई प्रोजेक्ट नहीं है।")}{" "}
            <Link href="/projects" className="font-semibold text-ink underline underline-offset-4">
              {t("See all work", "सारा काम देखें")}
            </Link>
          </p>
        )}

        {active && (
          <p className="mt-8 text-sm text-muted">
            <Link href={`/services/${active}`} className="font-semibold text-brand hover:text-brand-strong">
              {t("See packages and prices for this service →", "इस सेवा के पैकेज और कीमतें देखें →")}
            </Link>
          </p>
        )}
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
