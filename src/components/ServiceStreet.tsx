"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { useLang } from "@/components/LangProvider";
import { EDITORIAL_BANNERS } from "@/lib/art";
import { services } from "@/lib/services";
import { svc } from "@/lib/services-hi";

// Where each shop sits on the poster, as % of its width.
const SHOPS: { slug: string; left: number; width: number }[] = [
  { slug: "real-estate", left: 3.5, width: 19.3 },
  { slug: "artist-booking", left: 23.5, width: 16.8 },
  { slug: "portfolio", left: 40.6, width: 18.4 },
  { slug: "business-websites", left: 59.7, width: 17.6 },
  { slug: "erp-billing", left: 77.8, width: 20.6 },
];

/** The hand-drawn street poster. Every shop is a door into that service's own page. */
export function ServiceStreet() {
  const { lang, t } = useLang();

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="chip" style={{ ["--dot" as string]: "var(--brand)" }}>
            {t("One street, five shops", "एक गली, पांच दुकानें")}
          </span>
          <h2 className="mt-4 text-3xl tracking-tight md:text-[2.35rem]">
            {t("Walk in to the shop you need.", "जिस दुकान की ज़रूरत है, उसमें आइए।")}
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            {t(
              "Each storefront is one of our services. Tap a shop to see its work, prices and team.",
              "हर दुकान हमारी एक सेवा है। किसी दुकान पर टैप करें और उसका काम, कीमतें और टीम देखें।"
            )}
          </p>
        </div>
              </div>

      <div className="mt-6 md:mt-8">
        <div className="relative overflow-hidden rounded-xl border border-line bg-[#3a4350] md:rounded-2xl">
          <Image
            src={EDITORIAL_BANNERS.streetPoster}
            alt=""
            width={1584}
            height={642}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="h-auto w-full"
          />
          {SHOPS.map((shop, i) => {
            const s = services.find((x) => x.slug === shop.slug);
            if (!s) return null;
            const L = svc(s, lang);
            return (
              <Link
                key={shop.slug}
                href={`/services/${shop.slug}`}
                style={{ left: `${shop.left}%`, width: `${shop.width}%` }}
                className="group absolute bottom-[9%] top-[27%] hidden rounded-lg md:block outline-offset-2 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand"
              >
                <span className="sr-only">{L.name}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2 bottom-2 flex translate-y-1 items-center justify-between gap-2 rounded-md bg-[#0f1117]/90 px-3 py-2 text-left text-white opacity-0 shadow-md transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] text-white/60">0{i + 1}</span>
                    <span className="block truncate text-sm font-semibold">{L.tab}</span>
                    <span className="block truncate text-xs text-white/70">{L.priceLabel}</span>
                  </span>
                  <ArrowRightIcon className="size-4 shrink-0" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Phones: the shop doors are too small to tap on the picture, so list them */}
        <ul className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 md:hidden">
          {SHOPS.map((shop, i) => {
            const s = services.find((x) => x.slug === shop.slug);
            if (!s) return null;
            const L = svc(s, lang);
            return (
              <li key={shop.slug} className={i === SHOPS.length - 1 ? "min-[420px]:col-span-2" : ""}>
                <Link
                  href={`/services/${shop.slug}`}
                  className="flex min-h-14 items-center gap-3 rounded-lg border border-line bg-card px-3.5 py-2.5 transition-colors active:bg-surface-2"
                >
                  <span className="font-mono text-[11px] text-faint">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink">{L.tab}</span>
                    <span className="block truncate text-xs text-muted">{L.priceLabel}</span>
                  </span>
                  <ArrowRightIcon className="size-4 shrink-0 text-brand" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
