"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { WHY_CARD_ART } from "@/lib/art";
import { site } from "@/lib/site";

const sets = {
  business: [
    {
      id: "how-it-works",
      title: "How we work",
      titleHi: "हम कैसे काम करते हैं",
      sub: "Clear milestones from brief to go-live",
      subHi: "ब्रीफ़ से लॉन्च तक साफ़ माइलस्टोन",
      href: "/#process",
    },
    {
      id: "pricing",
      title: "Transparent pricing",
      titleHi: "पारदर्शी कीमतें",
      sub: "Fixed quotes with GST invoices",
      subHi: "GST इनवॉइस के साथ तय कोटेशन",
      href: "/services",
    },
    {
      id: "sites-built",
      title: "Live sites built",
      titleHi: "बनाई गई लाइव साइट्स",
      sub: "Real client work you can test today",
      subHi: "असली क्लाइंट का काम, जिसे आप आज ही देख सकते हैं",
      href: "/projects",
    },
    {
      id: "locations",
      title: "Where we operate",
      titleHi: "हम कहां काम करते हैं",
      sub: "Delhi NCR, Ranchi & remote India",
      subHi: "दिल्ली NCR, रांची और पूरे भारत में ऑनलाइन",
      href: "/contact",
    },
  ],
  creators: [
    {
      id: "student-portfolios",
      title: "Student portfolios",
      titleHi: "स्टूडेंट पोर्टफोलियो",
      sub: "Built for placements & internships",
      subHi: "प्लेसमेंट और इंटर्नशिप के लिए बने",
      href: "/services/portfolio",
    },
    {
      id: "artist-sites",
      title: "Artist booking sites",
      titleHi: "आर्टिस्ट बुकिंग साइट्स",
      sub: "Direct inquiries without aggregator cuts",
      subHi: "बिना कमीशन के सीधी पूछताछ",
      href: "/services/artist-booking",
    },
    {
      id: "community",
      title: `Learn with ${site.community.handle}`,
      titleHi: `${site.community.handle} के साथ सीखें`,
      sub: "Web, systems & developer community",
      subHi: "वेब, सिस्टम और डेवलपर कम्युनिटी",
      href: site.socials.codewithpt,
    },
    {
      id: "3d-walkthroughs",
      title: "3D property scenes",
      titleHi: "3D प्रॉपर्टी व्यू",
      sub: "Interactive floor & exterior walkthroughs",
      subHi: "इंटरैक्टिव फ़्लोर और एक्सटीरियर वॉकथ्रू",
      href: "/services/real-estate",
    },
  ],
} as const;

export function WhyTabs() {
  const [tab, setTab] = useState<keyof typeof sets>("business");
  const { lang, t } = useLang();

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="chip" style={{ ["--dot" as string]: "var(--brand)" }}>
            {t("Built from the ground up", "शुरुआत से बना")}
          </span>
          <h2 className="mt-4 text-3xl tracking-tight md:text-[2.4rem]">{t("Why people pick Shreesam", "लोग श्रीसम को क्यों चुनते हैं")}</h2>
        </div>

        <div
          role="tablist"
          aria-label={t("Audience switcher", "किसके लिए")}
          className="flex w-full overflow-hidden rounded-md border border-line bg-card text-sm sm:inline-flex sm:w-auto"
        >
          {(
            [
              ["business", t("For businesses", "बिज़नेस के लिए")],
              ["creators", t("For creators & students", "क्रिएटर्स और छात्रों के लिए")],
            ] as const
          ).map(([k, label], idx) => {
            const active = tab === k;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(k)}
                className={`min-h-11 flex-1 px-4 py-2 font-medium transition-colors sm:flex-none ${
                  idx === 0 ? "rounded-l-[5px]" : "rounded-r-[5px]"
                } ${
                  active
                    ? "bg-ink text-bg"
                    : "text-muted hover:bg-surface-2 hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <ul role="tabpanel" className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {sets[tab].map((item, i) => {
          const external = item.href.startsWith("http");
          const title = lang === "hi" ? item.titleHi : item.title;
          const sub = lang === "hi" ? item.subHi : item.sub;
          const src = WHY_CARD_ART[item.id] ?? WHY_CARD_ART["how-it-works"];
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group grid grid-cols-[104px_1fr] items-center gap-x-4 rounded-xl border border-line bg-card p-2.5 focus-visible:outline-none sm:block sm:border-0 sm:bg-transparent sm:p-0"
              >
                <span className="relative row-span-3 block aspect-square overflow-hidden rounded-lg border border-line/60 bg-surface sm:aspect-[3/2] sm:rounded-xl">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 104px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="col-start-2 block self-end px-0.5 font-mono text-[11px] sm:mt-3.5 font-medium uppercase tracking-wider text-faint">
                  0{i + 1} / {tab === "business" ? t("The better way", "बेहतर तरीका") : t("Made for you", "आपके लिए बना")}
                </span>
                <span className="col-start-2 mt-0.5 block px-0.5 text-[0.95rem] font-semibold sm:mt-1 sm:text-base text-ink transition-colors group-hover:text-brand">
                  {title}
                </span>
                <span className="col-start-2 mt-0.5 block self-start px-0.5 text-sm leading-snug text-muted">{sub}</span>
                <span className="mx-0.5 mt-3 hidden h-[2px] rounded-full bg-line sm:block">
                  <span className="block h-full w-0 rounded-full bg-brand transition-all duration-500 group-hover:w-full" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
