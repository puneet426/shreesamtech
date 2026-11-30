"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightUpIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/Icons";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/components/LangProvider";
import { Logo } from "@/components/Logo";
import { ThemeSegmentedSwitch } from "@/components/ThemeToggle";
import { useCallbackModal } from "@/components/CallbackModal";
import { EDITORIAL_BANNERS } from "@/lib/art";
import { services } from "@/lib/services";
import { svc } from "@/lib/services-hi";
import { site } from "@/lib/site";

const industries: [string, string][] = [
  ["Builders & developers", "बिल्डर और डेवलपर"],
  ["Coaching institutes", "कोचिंग संस्थान"],
  ["Singers & bands", "गायक और बैंड"],
  ["Students & job seekers", "छात्र और नौकरी चाहने वाले"],
  ["Clinics & shops", "क्लीनिक और दुकानें"],
  ["Startups", "स्टार्टअप्स"],
];

export function Footer() {
  const openCallback = useCallbackModal();
  const { lang, t } = useLang();
  const [ticker, setTicker] = useState<"services" | "industries">("services");
  const words =
    ticker === "services"
      ? services.map((s) => svc(s, lang).name)
      : industries.map(([en, hi]) => (lang === "hi" ? hi : en));
  const year = new Date().getFullYear();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.address.line1}, ${site.address.line2}, ${site.address.pin}`
  )}`;

  return (
    <footer className="relative overflow-clip border-t border-line bg-bg-alt">
      <div className="container-x pt-14 pb-10 lg:pb-14">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1.15fr] lg:items-start">
          {/* Left column: Brand switch, office coordinates, wide illustrated storefront banner */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Logo />
              <div className="flex flex-wrap items-center gap-2">
                <LangToggle />
                <ThemeSegmentedSwitch />
              </div>
            </div>

            <div className="mt-9 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-faint">{t("Head office", "मुख्य कार्यालय")}</p>
                <p className="mt-2 font-medium leading-relaxed text-ink">
                  {site.address.line1},<br />
                  {site.address.line2}, {site.address.pin}
                </p>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-strong"
                >
                  {t("Directions on Google", "Google पर रास्ता देखें")} <ArrowRightUpIcon className="size-3.5" />
                </a>
                <div className="mt-3 h-32 w-full max-w-sm overflow-hidden rounded-lg border border-line bg-bg-alt">
                  <iframe
                    title={t("Shreesam office on Google Maps", "Google Maps पर श्रीसम ऑफ़िस")}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(`Surya Heights, Chipyana, Greater Noida ${site.address.pin}`)}&output=embed`}
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-faint">{t("Operating across", "कहां-कहां काम करते हैं")}</p>
                <p className="mt-1.5 text-sm font-medium text-ink">
                  {t("Greater Noida · Noida · Delhi · Gurugram · Ranchi", "ग्रेटर नोएडा · नोएडा · दिल्ली · गुरुग्राम · रांची")}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-faint">{t("Email", "ईमेल")}</p>
                <a href={`mailto:${site.email}`} className="mt-2 block font-medium text-ink transition hover:text-brand">
                  {site.email}
                </a>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-faint">{t("Hotline", "हेल्पलाइन")}</p>
                <a href={`tel:+${site.phoneRaw}`} className="mt-2 block font-mono font-medium text-ink transition hover:text-brand">
                  {site.phone}
                </a>
                <div className="mt-6 flex gap-2">
                  {[
                    { href: site.socials.instagram, label: "Shreesam on Instagram", Icon: InstagramIcon },
                    { href: site.socials.linkedin, label: "Shreesam on LinkedIn", Icon: LinkedInIcon },
                    { href: site.socials.x, label: "Shreesam on X", Icon: XIcon },
                  ].map(({ href, label, Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-9 w-9 place-items-center rounded-md border border-line bg-card text-ink transition hover:border-brand hover:text-brand"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-9 overflow-hidden rounded-xl border border-line bg-card">
              <Image
                src={EDITORIAL_BANNERS.streetPoster}
                alt={t(
                  "Hand-drawn street of five shops: 3D real estate, artist booking, portfolio studio, business sites, ERP and billing",
                  "पांच दुकानों वाली गली: 3D रियल एस्टेट, आर्टिस्ट बुकिंग, पोर्टफोलियो स्टूडियो, बिज़नेस साइट्स, ERP और बिलिंग"
                )}
                width={1584}
                height={642}
                sizes="(min-width: 1024px) 42vw, 94vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Right column: Clean link columns, segmented marquee, tilted corner card */}
          <div className="flex min-w-0 flex-col">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-faint">{t("Company", "कंपनी")}</p>
                <ul className="mt-3 space-y-2.5 text-base font-medium text-ink">
                  <li><Link href="/about" className="transition hover:text-brand">{t("About us", "हमारे बारे में")}</Link></li>
                  <li><Link href="/projects" className="transition hover:text-brand">{t("Our work", "हमारा काम")}</Link></li>
                  <li><Link href="/services" className="transition hover:text-brand">{t("Pricing", "कीमतें")}</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-faint">{t("Connect", "जुड़ें")}</p>
                <ul className="mt-3 space-y-2.5 text-base font-medium text-ink">
                  <li><Link href="/contact" className="transition hover:text-brand">{t("Contact", "संपर्क")}</Link></li>
                  <li><Link href="/about#team" className="transition hover:text-brand">{t("Team", "टीम")}</Link></li>
                  <li>
                    <a
                      href={site.socials.codewithpt}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-brand"
                    >
                      {site.community.handle}
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-faint">{t("Services", "सेवाएं")}</p>
                <ul className="mt-3 space-y-2.5 text-sm font-medium text-muted">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="transition hover:text-brand">
                        {svc(s, lang).name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-9 min-w-0 max-w-full">
              <div className="inline-flex overflow-hidden rounded-md border border-line bg-card text-sm" role="tablist">
                {(["industries", "services"] as const).map((k, idx) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={ticker === k}
                    onClick={() => setTicker(k)}
                    className={`px-3.5 py-1.5 font-medium capitalize transition-colors ${
                      idx === 0 ? "rounded-l-[5px]" : "rounded-r-[5px]"
                    } ${ticker === k ? "bg-ink text-bg" : "text-muted hover:text-ink"}`}
                  >
                    {k === "industries" ? t("Industries", "उद्योग") : t("Services", "सेवाएं")}
                  </button>
                ))}
              </div>
              <div
                className="mt-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
                aria-hidden="true"
              >
                <div
                  key={ticker}
                  className="animate-marquee flex w-max whitespace-nowrap font-serif text-3xl font-bold text-faint/55 md:text-4xl"
                >
                  {[0, 1].map((n) => (
                    <span key={n} className="pr-6">
                      {words.join(" · ")} ·{" "}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Pinned callback card */}
            <div className="mt-10 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={() => openCallback("footer-pinned-card")}
                className="group relative w-full max-w-[440px] rounded-xl border border-white/15 bg-[#0f1117] p-7 text-left text-white transition-transform duration-300 ease-out hover:border-sky/50 lg:rotate-[3.5deg] lg:hover:rotate-0"
              >
                <span className="absolute left-3 top-3 h-1.5 w-1.5 rounded-full bg-white/40" aria-hidden="true" />
                <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-white/40" aria-hidden="true" />
                <span className="absolute bottom-3 left-3 h-1.5 w-1.5 rounded-full bg-white/40" aria-hidden="true" />
                <span className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-white/40" aria-hidden="true" />
                <span className="block font-sans text-2xl font-bold uppercase leading-[1.1] tracking-tight text-white/90 md:text-[1.75rem]">
                  {t("Let's build something meaningful together", "आइए मिलकर कुछ ख़ास बनाएं")}
                </span>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-[#3375ff]">
                  {t("Let's talk", "बात करें")} <ArrowRightUpIcon className="size-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-bg/50">
        <div className="container-x flex flex-col gap-3 py-5 text-sm text-muted md:flex-row md:items-center md:justify-between md:pr-20">
          <p>
            © {year} {site.legalName} · GSTIN {site.gstin}
            {site.cin ? ` · CIN ${site.cin}` : ""}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-brand">{t("Privacy Policy", "प्राइवेसी पॉलिसी")}</Link>
            <Link href="/terms" className="transition hover:text-brand">{t("Terms & Conditions", "नियम और शर्तें")}</Link>
            <Link href="/refund-policy" className="transition hover:text-brand">{t("Refund & Cancellation", "रिफ़ंड और कैंसलेशन")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
