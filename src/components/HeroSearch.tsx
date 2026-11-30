"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPinIcon, SearchIcon } from "@/components/Icons";
import { CATEGORY_ICONS } from "@/lib/art";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { services } from "@/lib/services";
import { pkg, svc } from "@/lib/services-hi";
import { inr } from "@/lib/site";

type Item = {
  key: string;
  label: string;
  /** English + Hindi text, so either language finds the item. */
  search: string;
  category: string;
  slug: string;
  pkg?: string;
  price?: string;
};

function buildItems(lang: Lang): Item[] {
  return services.flatMap((s) => {
    const loc = svc(s, lang);
    const hiS = svc(s, "hi");
    const pk = s.groups.flatMap((g) => g.packages).map((p) => {
      const lp = pkg(p, lang);
      return {
        key: `${s.slug}-${p.name}`,
        label: lp.name,
        search: `${p.name} ${pkg(p, "hi").name} ${s.name} ${hiS.name}`.toLowerCase(),
        category: loc.tab,
        slug: s.slug,
        pkg: p.name,
        price: `${lp.pricePrefix ? `${lp.pricePrefix} ` : ""}${inr(p.price)}`,
      };
    });
    return [
      {
        key: s.slug,
        label: loc.name,
        search: `${s.name} ${hiS.name} ${hiS.tab}`.toLowerCase(),
        category: lang === "hi" ? "सेवा" : "Service",
        slug: s.slug,
        price: loc.priceLabel,
      },
      ...pk,
    ];
  });
}

const POPULAR_KEYS = [
  "real-estate-3D Website",
  "portfolio-Student Portfolio",
  "artist-booking-Booking Website",
  "business-websites-2D Business Website",
  "erp-billing",
];

// [English value sent in the URL, Hindi label]
const CITIES: [string, string][] = [
  ["Greater Noida", "ग्रेटर नोएडा"],
  ["Noida", "नोएडा"],
  ["Delhi", "दिल्ली"],
  ["Gurugram", "गुरुग्राम"],
  ["Ghaziabad", "गाज़ियाबाद"],
  ["Ranchi", "रांची"],
  ["Anywhere in India (online)", "भारत में कहीं भी (ऑनलाइन)"],
];

export function HeroSearch() {
  const router = useRouter();
  const { lang, t } = useLang();
  const allItems = useMemo(() => buildItems(lang), [lang]);
  const popular = useMemo(
    () => POPULAR_KEYS.map((k) => allItems.find((i) => i.key === k)).filter((x): x is Item => Boolean(x)),
    [allItems]
  );
  const cityLabel = (c: string) => (lang === "hi" ? CITIES.find(([en]) => en === c)?.[1] ?? c : c);
  const wrap = useRef<HTMLFormElement>(null);
  const [open, setOpen] = useState<"what" | "where" | null>(null);
  const [q, setQ] = useState("");
  const [pick, setPick] = useState<Item | null>(null);
  const [city, setCity] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const cityId = useId();

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term || (pick && q === pick.label)) return popular;
    return allItems
      .filter((i) => `${i.label} ${i.category} ${i.search}`.toLowerCase().includes(term))
      .slice(0, 8);
  }, [q, pick, allItems, popular]);

  const cityResults = useMemo(() => {
    const term = city.trim().toLowerCase();
    return CITIES.filter(([en, hi]) => !term || en.toLowerCase().includes(term) || hi.includes(term)).map(
      ([en]) => en
    );
  }, [city]);

  function choose(i: Item) {
    setPick(i);
    setQ(i.label);
    setOpen("where");
    setActive(0);
    document.getElementById(cityId)?.focus();
  }

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const target = pick ?? (q.trim() ? results[0] : null);
    if (!target || !q.trim()) {
      router.push("/services");
      return;
    }
    const params = new URLSearchParams();
    if (target.pkg) params.set("package", target.pkg);
    if (city) params.set("city", city);
    router.push(`/services/${target.slug}${params.size ? `?${params}` : ""}`);
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>, len: number, onEnter: (i: number) => void) {
    if (e.key === "Escape") {
      setOpen(null);
      return;
    }
    if (!len) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % len);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + len) % len);
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      onEnter(active);
    }
  }

  const activeWhatId = open === "what" && results[active] ? `${listId}-opt-${active}` : undefined;
  const activeWhereId = open === "where" && cityResults[active] ? `${cityId}-opt-${active}` : undefined;

  return (
    <form ref={wrap} onSubmit={submit} role="search" className="relative z-20 mx-auto w-full max-w-[780px]">
      <div className="flex flex-col rounded-2xl border border-line bg-bg/95 p-1.5 shadow-sm backdrop-blur-md dark:bg-card/95 sm:flex-row sm:items-center sm:rounded-full">
        <label className="group flex flex-1 items-center gap-2.5 rounded-full px-4 py-2.5 has-focus-visible:[&>svg]:stroke-[2.5]">
          <SearchIcon className="size-4 shrink-0 text-muted transition-all" aria-hidden="true" />
          <span className="sr-only">{t("What do you need?", "आपको क्या चाहिए?")}</span>
          <input
            role="combobox"
            aria-expanded={open === "what"}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeWhatId}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPick(null);
              setOpen("what");
              setActive(0);
            }}
            onFocus={() => {
              setOpen("what");
              setActive(0);
            }}
            onKeyDown={(e) => onKey(e, results.length, (i) => results[i] && choose(results[i]))}
            placeholder={t("3D website, portfolio, or GST billing", "3D वेबसाइट, पोर्टफोलियो या GST बिलिंग")}
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-faint sm:text-[0.92rem]"
          />
        </label>

        <span className="mx-3 h-px bg-line sm:mx-0 sm:h-7 sm:w-px" aria-hidden="true" />

        <label className="flex flex-1 items-center gap-2.5 rounded-full px-4 py-2.5">
          <MapPinIcon className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">{t("Where is your business?", "आपका बिज़नेस कहां है?")}</span>
          <input
            id={cityId}
            role="combobox"
            aria-expanded={open === "where"}
            aria-controls={`${cityId}-list`}
            aria-autocomplete="list"
            aria-activedescendant={activeWhereId}
            value={cityLabel(city)}
            onChange={(e) => {
              setCity(e.target.value);
              setOpen("where");
              setActive(0);
            }}
            onFocus={() => {
              setOpen("where");
              setActive(0);
            }}
            onKeyDown={(e) =>
              onKey(e, cityResults.length, (i) => {
                if (cityResults[i]) {
                  setCity(cityResults[i]);
                  setOpen(null);
                }
              })
            }
            placeholder={t("City or remote across India", "शहर, या पूरे भारत में ऑनलाइन")}
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-faint sm:text-[0.92rem]"
          />
        </label>

        <button
          type="submit"
          aria-label={t("Search services", "सेवाएं खोजें")}
          className="m-1 grid h-12 shrink-0 place-items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-strong sm:h-11 sm:w-11 sm:rounded-full sm:px-0"
        >
          <span className="sm:hidden">{t("Search services", "सेवाएं खोजें")}</span>
          <SearchIcon className="hidden size-4 sm:block" />
        </button>
      </div>

      {open === "what" && (
        <div
          id={listId}
          role="listbox"
          className="absolute left-0 top-full z-30 mt-2 max-h-[360px] w-full overflow-y-auto rounded-xl border border-line bg-popover p-2 text-left text-ink shadow-md sm:w-[440px]"
        >
          <p className="px-2.5 pb-1 pt-1.5 text-xs font-medium text-muted">
            {q.trim() && !(pick && q === pick.label) ? t(`${results.length} matches`, `${results.length} नतीजे`) : t("Popular searches", "लोकप्रिय खोजें")}
          </p>
          {results.length === 0 && (
            <p className="px-2.5 py-3 text-sm text-muted">
              {t(
                `Nothing matches “${q}”. Press Search to browse all services.`,
                `“${q}” से कुछ नहीं मिला। सभी सेवाएं देखने के लिए खोज दबाएं।`
              )}
            </p>
          )}
          {results.map((r, i) => (
            <button
              id={`${listId}-opt-${i}`}
              type="button"
              role="option"
              aria-selected={i === active}
              key={r.key}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(r)}
              className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                i === active ? "bg-surface-2" : "hover:bg-surface-2/60"
              }`}
            >
              <Image
                src={CATEGORY_ICONS[r.slug] ?? CATEGORY_ICONS.all}
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 shrink-0 object-contain"
              />
              <span className="flex-1 font-medium text-ink">{r.label}</span>
              <span className="text-xs text-muted">{r.price ?? r.category}</span>
            </button>
          ))}
          <p className="mt-1 border-t border-line px-2.5 pb-1 pt-2.5 text-xs font-medium text-muted">
            {t("Categories", "श्रेणियां")}
          </p>
          <div className="flex flex-wrap gap-1.5 px-2 pb-1.5">
            {services.map((s) => (
              <button
                type="button"
                key={s.slug}
                onClick={() => {
                  const found = allItems.find((i) => i.key === s.slug);
                  if (found) choose(found);
                }}
                className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink transition hover:border-brand/50 hover:bg-surface-2"
              >
                {svc(s, lang).tab}
              </button>
            ))}
          </div>
        </div>
      )}

      {open === "where" && (
        <div
          id={`${cityId}-list`}
          role="listbox"
          className="absolute right-0 top-full z-30 mt-2 w-full rounded-xl border border-line bg-popover p-2 text-left text-ink shadow-md sm:w-[340px]"
        >
          <p className="px-2.5 pb-1 pt-1.5 text-xs font-medium text-muted">{t("Operating cities", "हमारे शहर")}</p>
          {cityResults.map((c, i) => (
            <button
              id={`${cityId}-opt-${i}`}
              type="button"
              role="option"
              aria-selected={i === active}
              key={c}
              onMouseEnter={() => setActive(i)}
              onClick={() => {
                setCity(c);
                setOpen(null);
              }}
              className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-sm transition-colors ${
                i === active ? "bg-surface-2" : "hover:bg-surface-2/60"
              }`}
            >
              <MapPinIcon className="size-4 shrink-0 text-brand" />
              <span>{cityLabel(c)}</span>
            </button>
          ))}
          {cityResults.length === 0 && (
            <p className="px-2.5 py-3 text-sm text-muted">
              {t("We deliver remotely across India too.", "हम पूरे भारत में ऑनलाइन भी काम करते हैं।")}
            </p>
          )}
        </div>
      )}
    </form>
  );
}
