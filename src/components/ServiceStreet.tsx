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
  { slug: "real-estate", left: 2, width: 20.5 },
  { slug: "artist-booking", left: 23, width: 18.5 },
  { slug: "portfolio", left: 42, width: 18 },
  { slug: "business-websites", left: 60.5, width: 18 },
  { slug: "erp-billing", left: 79, width: 19 },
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
        <p className="text-sm text-muted md:hidden">{t("Swipe the street →", "गली को स्वाइप करें →")}</p>
      </div>

      <div className="no-scrollbar -mx-4 mt-8 overflow-x-auto px-4 md:mx-0 md:px-0">
        <div className="relative min-w-[860px] overflow-hidden rounded-2xl border border-line bg-[#cfe6f5]">
          <Image
            src={EDITORIAL_BANNERS.streetPoster}
            alt=""
            width={1600}
            height={527}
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
                className="group absolute bottom-[9%] top-[18%] rounded-lg outline-offset-2 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand"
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
      </div>
    </div>
  );
}
