"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRightIcon,
  ArrowRightUpIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { LangToggle } from "@/components/LangToggle";
import { useLang } from "@/components/LangProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CATEGORY_ICONS, EDITORIAL_BANNERS } from "@/lib/art";
import { services } from "@/lib/services";
import { svc } from "@/lib/services-hi";
import { site } from "@/lib/site";

const whyLinks = [
  { href: "/about", label: "About us", hi: "हमारे बारे में" },
  { href: "/#process", label: "How it works", hi: "हम कैसे काम करते हैं" },
  { href: "/services", label: "Pricing & packages", hi: "कीमतें और पैकेज" },
  { href: "/projects", label: "Our work", hi: "हमारा काम" },
  { href: "/#stories", label: "Client stories", hi: "क्लाइंट्स की बातें" },
  { href: "/about#team", label: "Meet the team", hi: "टीम से मिलें" },
  { href: "/contact", label: "Contact", hi: "संपर्क" },
];

type Menu = "services" | "why" | null;

export function Header() {
  const pathname = usePathname();
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<Menu>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const show = (m: Menu) => {
    if (timer.current) clearTimeout(timer.current);
    setMenu(m);
  };
  const hide = () => {
    timer.current = setTimeout(() => setMenu(null), 140);
  };

  const navBtn = (m: Exclude<Menu, null>, label: string, active: boolean) => (
    <button
      type="button"
      aria-expanded={menu === m}
      aria-haspopup="true"
      onClick={() => setMenu((v) => (v === m ? null : m))}
      onMouseEnter={() => show(m)}
      onMouseLeave={hide}
      className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-brand ${
        active || menu === m ? "text-brand" : "text-ink"
      }`}
    >
      {label}
      <ChevronDownIcon className={`size-3.5 transition-transform ${menu === m ? "rotate-180" : ""}`} />
    </button>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:px-6 lg:px-10">
        <Logo />

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex" aria-label="Main">
          {navBtn("services", t("Our Services", "हमारी सेवाएं"), pathname.startsWith("/services"))}
          {navBtn("why", t("Company", "कंपनी"), false)}
          <Link
            href="/projects"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-brand ${
              pathname.startsWith("/projects") ? "text-brand" : "text-ink"
            }`}
          >
            {t("Our Work", "हमारा काम")}
          </Link>
          <Link
            href="/contact"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-brand ${
              pathname === "/contact" ? "text-brand" : "text-ink"
            }`}
          >
            {t("Contact Us", "संपर्क करें")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <span className="hidden sm:contents">
            <ThemeToggle />
          </span>
          <Link
            href="/contact#enquiry"
            className="btn btn-ghost hidden !min-h-9 !px-3.5 !py-1.5 text-[0.82rem] xl:inline-flex"
          >
            {t("Get a quote", "कोटेशन लें")} <ArrowRightUpIcon className="size-3.5" />
          </Link>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden !min-h-9 !px-3.5 !py-1.5 text-[0.82rem] md:inline-flex"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md border border-line bg-bg text-ink lg:hidden"
            aria-label={open ? t("Close menu", "मेनू बंद करें") : t("Open menu", "मेनू खोलें")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {/* Desktop dropdowns */}
      <AnimatePresence>
        {menu && (
          <motion.div
            key={menu}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            onMouseEnter={() => show(menu)}
            onMouseLeave={hide}
            className="absolute left-1/2 top-full hidden -translate-x-1/2 lg:block"
          >
            {menu === "services" ? (
              <div className="mt-px grid w-[940px] grid-cols-[310px_1fr] gap-8 rounded-b-xl border border-t-0 border-line bg-popover p-6 shadow-md">
                <div className="flex flex-col">
                  <span className="chip self-start">{t("Websites and software", "वेबसाइट और सॉफ्टवेयर")}</span>
                  <p className="mt-4 font-serif text-[1.55rem] font-bold leading-snug text-ink">
                    {t("Five services.", "पांच सेवाएं।")}
                    <br />
                    {t("One team you can call.", "एक टीम, जिसे आप कॉल कर सकें।")}
                  </p>
                  <Link
                    href="/services"
                    className="mt-3 inline-flex items-center gap-1 self-start text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-strong"
                  >
                    {t("Explore all services", "सभी सेवाएं देखें")} <ArrowRightIcon className="size-3.5" />
                  </Link>
                  <div className="relative mt-auto aspect-[16/9] overflow-hidden rounded-lg border border-line/60">
                    <Image
                      src={EDITORIAL_BANNERS.promo}
                      alt="Shreesam web design studio scroll"
                      fill
                      sizes="310px"
                      className="object-cover object-right"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-faint">{t("Our services", "हमारी सेवाएं")}</p>
                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                    {services.map((s, i) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="group flex items-center gap-3.5 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-surface-2"
                        >
                          <Image
                            src={CATEGORY_ICONS[s.slug] ?? CATEGORY_ICONS.all}
                            alt=""
                            width={40}
                            height={40}
                            className="h-10 w-10 shrink-0 object-contain"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block font-mono text-[11px] text-faint">0{i + 1}</span>
                            <span className="block truncate font-semibold leading-tight text-ink group-hover:text-brand">
                              {svc(s, lang).name}
                            </span>
                            <span className="block truncate text-xs text-muted">{svc(s, lang).priceLabel}</span>
                          </span>
                          <ArrowRightIcon className="size-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/contact#enquiry"
                        className="group flex items-center gap-3.5 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-surface-2"
                      >
                        <Image
                          src={CATEGORY_ICONS.all}
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10 shrink-0 object-contain"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[11px] text-faint">0{services.length + 1}</span>
                          <span className="block truncate font-semibold leading-tight text-ink group-hover:text-brand">
                            {t("Something custom", "कुछ कस्टम चाहिए")}
                          </span>
                          <span className="block truncate text-xs text-muted">{t("Tell us the workflow", "अपना काम का तरीका बताएं")}</span>
                        </span>
                        <ArrowRightIcon className="size-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <ul className="mt-px w-[250px] rounded-b-xl border border-t-0 border-line bg-popover p-2 shadow-md">
                {whyLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-2"
                    >
                      <span>{lang === "hi" ? l.hi : l.label}</span>
                      <ArrowRightIcon className="size-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-bg lg:hidden"
          >
            <div className="px-5 pb-[calc(3rem+env(safe-area-inset-bottom))] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-faint">{t("Our services", "हमारी सेवाएं")}</p>
              <div className="mt-2 grid gap-1">
                {services.map((s, i) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-center gap-3.5 rounded-lg p-2.5 transition-colors hover:bg-surface-2"
                  >
                    <Image
                      src={CATEGORY_ICONS[s.slug] ?? CATEGORY_ICONS.all}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 object-contain"
                    />
                    <span className="flex-1">
                      <span className="block font-mono text-[11px] text-faint">0{i + 1}</span>
                      <span className="block font-semibold text-ink">{svc(s, lang).name}</span>
                    </span>
                    <ArrowRightIcon className="size-4 text-faint" />
                  </Link>
                ))}
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-faint">{t("Explore", "और देखें")}</p>
              <div className="mt-2 grid">
                {whyLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="flex items-center justify-between border-b border-line py-3.5 font-medium text-ink"
                  >
                    <span>{lang === "hi" ? l.hi : l.label}</span>
                    <ArrowRightIcon className="size-4 text-faint" />
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between border-b border-line pb-4">
                <span className="text-sm font-medium text-ink">{t("Light / dark", "लाइट / डार्क")}</span>
                <ThemeToggle />
              </div>
              <div className="mt-6 grid gap-3">
                <Link href="/contact#enquiry" className="btn btn-ghost">
                  {t("Get a quote", "कोटेशन लें")} <ArrowRightUpIcon className="size-4" />
                </Link>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <WhatsAppIcon className="h-4 w-4" /> {t("WhatsApp us", "WhatsApp करें")}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
