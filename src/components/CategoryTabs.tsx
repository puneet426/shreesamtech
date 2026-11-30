"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightUpIcon } from "@/components/Icons";
import { useLang } from "@/components/LangProvider";
import { CATEGORY_ICONS, getPackageArt } from "@/lib/art";
import { services } from "@/lib/services";
import { pkg, svc } from "@/lib/services-hi";
import { inr } from "@/lib/site";

/**
 * Row of category icons. Each icon is a plain link that opens that service's
 * own page (/services/<slug>); "All services" opens /services.
 * Pass `current` on a service page to mark where the visitor already is.
 */
export function CategoryNav({ current, showAll = true }: { current?: string; showAll?: boolean }) {
  const { lang, t } = useLang();

  const items = [
    ...(showAll ? [{ key: "all", label: t("All services", "सभी सेवाएं"), href: "/services", icon: CATEGORY_ICONS.all }] : []),
    ...services.map((s) => ({
      key: s.slug,
      label: svc(s, lang).tab,
      href: `/services/${s.slug}`,
      icon: CATEGORY_ICONS[s.slug] ?? CATEGORY_ICONS.all,
    })),
  ];

  return (
    <nav aria-label={t("Service categories", "सेवा श्रेणियां")}>
      <ul className="grid grid-cols-3 gap-x-2 gap-y-1 md:flex md:justify-center md:gap-8">
        {items.map((it) => {
          const on = current === it.key;
          return (
            <li key={it.key} className="min-w-0 md:shrink-0">
              <Link
                href={it.href}
                aria-current={on ? "page" : undefined}
                className={`group flex h-full flex-col items-center gap-1.5 rounded-lg border-b-2 px-1 pb-2.5 pt-2 text-center text-[0.8rem] leading-tight transition-colors md:gap-2 md:rounded-none md:px-2 md:pb-3 md:pt-1 md:text-sm ${
                  on ? "border-brand font-semibold text-ink" : "border-transparent text-muted hover:border-line hover:text-ink"
                }`}
              >
                <Image
                  src={it.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="h-10 w-10 object-contain transition-transform duration-300 group-hover:-translate-y-0.5 md:h-12 md:w-12"
                />
                <span className="text-balance md:whitespace-nowrap">{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// The packages people ask about most, one per service plus the 3D upgrade.
const POPULAR: [string, string][] = [
  ["real-estate", "3D Website"],
  ["portfolio", "Student Portfolio"],
  ["artist-booking", "Booking Website"],
  ["business-websites", "2D Business Website"],
  ["real-estate", "2D Website"],
];

export function PopularPackages() {
  const { lang, t } = useLang();

  const cards = POPULAR.flatMap(([slug, name]) => {
    const s = services.find((x) => x.slug === slug);
    const p = s?.groups.flatMap((g) => g.packages).find((x) => x.name === name);
    if (!s || !p) return [];
    const loc = pkg(p, lang);
    return [
      {
        key: `${slug}-${name}`,
        title: loc.name,
        category: svc(s, lang).tab,
        price: `${loc.pricePrefix ? `${loc.pricePrefix} ` : ""}${inr(p.price)}`,
        href: `/services/${slug}?package=${encodeURIComponent(p.name)}#pricing`,
        art: getPackageArt(p.name, slug),
      },
    ];
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl tracking-tight md:text-[2.35rem]">{t("Most asked for", "सबसे ज़्यादा मांगे गए")}</h2>
          <p className="mt-2 text-muted">
            {t(
              "Fixed starting prices. Pick one and see what's included.",
              "तय शुरुआती कीमतें। कोई भी चुनें और देखें उसमें क्या-क्या शामिल है।"
            )}
          </p>
        </div>
        <Link href="/services" className="btn btn-ghost !min-h-9 text-sm">
          <span className="underline underline-offset-4">{t("View all services", "सभी सेवाएं देखें")}</span>
          <ArrowRightUpIcon className="size-4" />
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
        {cards.map((c) => (
          <li key={c.key}>
            <Link href={c.href} className="group block focus-visible:outline-none">
              <span className="relative block aspect-[3/2] overflow-hidden rounded-xl border border-line/60 bg-surface">
                <Image
                  src={c.art}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 19vw, (min-width: 768px) 32vw, 46vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  {c.category}
                </span>
              </span>
              <span className="mt-3 block px-0.5 font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
                {c.title}
              </span>
              <span className="mt-0.5 block px-0.5 text-sm text-muted">{c.price}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Home page block: category icons that open their own pages, then popular packages. */
export function CategoryTabs() {
  return (
    <div>
      <CategoryNav />
      <div className="mt-12">
        <PopularPackages />
      </div>
    </div>
  );
}
