import type { Metadata } from "next";
import Link from "next/link";
import { CategoryNav } from "@/components/CategoryTabs";
import { ArrowRightIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBand, PageHero } from "@/components/ui";
import { projectsFor } from "@/lib/projects";
import { getT } from "@/lib/i18n-server";
import { services } from "@/lib/services";
import { pkg, svc } from "@/lib/services-hi";
import { inr } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Real estate websites, artist booking sites, portfolios, business websites and custom ERP/billing software. See packages and prices.",
};

export default async function ServicesPage() {
  const { lang, t } = await getT();
  return (
    <>
      <PageHero
        eyebrow={t("Services & pricing", "सेवाएं और कीमतें")}
        title={t("Everything we build,", "हम जो कुछ बनाते हैं,")}
        muted={t("with prices you can see.", "कीमतें साफ़-साफ़ लिखी हुई।")}
        text={t(
          "Tap a service to see its packages, features and the client projects we built in that category.",
          "किसी सेवा पर टैप करें और उसके पैकेज, फ़ीचर और उस श्रेणी में बने क्लाइंट प्रोजेक्ट देखें।"
        )}
      />

      <section className="container-x pt-12">
        <CategoryNav current="all" />
      </section>

      <section className="container-x py-12">
        <div className="grid gap-5">
          {services.map((s, i) => {
            const count = projectsFor(s.slug).length;
            const allPkgs = s.groups.flatMap((g) => g.packages);
            const L = svc(s, lang);
            return (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group card grid gap-6 p-6 transition hover:border-brand/60 md:grid-cols-[auto_1fr_auto] md:items-center md:p-8"
                >
                  <ServiceIcon
                    name={s.icon}
                    className="h-14 w-14 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <div>
                    <h2 className="font-sans text-2xl font-bold text-ink">{L.name}</h2>
                    <p className="mt-1.5 text-muted">{L.short}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {allPkgs.slice(0, 5).map((p) => (
                        <span
                          key={p.name}
                          className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink"
                        >
                          {pkg(p, lang).name} · {pkg(p, lang).pricePrefix ? `${pkg(p, lang).pricePrefix} ` : ""}
                          {inr(p.price)}
                        </span>
                      ))}
                      {s.quoteOnly && (
                        <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink">
                          Billing &amp; POS · ERP · SaaS
                        </span>
                      )}
                      {count > 0 && (
                        <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                          {t(`${count} client project${count > 1 ? "s" : ""}`, `${count} क्लाइंट प्रोजेक्ट`)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-6 md:flex-col md:items-end">
                    <span className="font-serif text-xl font-bold text-ink">{L.priceLabel}</span>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-brand">
                      {t("View details", "पूरी जानकारी")}{" "}
                      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
