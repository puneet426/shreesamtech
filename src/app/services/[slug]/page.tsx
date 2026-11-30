import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallbackButton } from "@/components/CallbackModal";
import { CategoryNav } from "@/components/CategoryTabs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ArrowRightIcon, ArrowRightUpIcon, CheckIcon, ShieldCheckIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { CtaBand, Faq, PricingCard, ProjectCard, SectionHeading } from "@/components/ui";
import { CATEGORY_ICONS, SHOP_ART, getPackageArt } from "@/lib/art";
import { projectsFor } from "@/lib/projects";
import { getT } from "@/lib/i18n-server";
import { getService, services } from "@/lib/services";
import { pkg as pkgText, svc } from "@/lib/services-hi";
import { site, waLink } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: `${s.name} · ${s.priceLabel}`, description: s.short };
}

export default async function ServicePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ package?: string }>;
}) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const { lang, t } = await getT();
  const L = svc(s, lang);
  const picked = (await searchParams).package;
  const work = projectsFor(s.slug);
  const isBooking = s.slug === "artist-booking";
  const idx = services.findIndex((x) => x.slug === s.slug);
  const allPackages = s.groups.flatMap((g) => g.packages);
  const heroArt = CATEGORY_ICONS[s.slug] ?? CATEGORY_ICONS.all;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-bg">
        <div
          className="hero-grid-minor pointer-events-none absolute inset-0 opacity-25 dark:opacity-10"
          aria-hidden="true"
        />
        <div className="container-x relative py-12 text-center md:py-16">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-sm text-muted">
            <Link href="/" className="transition hover:text-brand">
              {t("Home", "होम")}
            </Link>
            <ArrowRightIcon className="size-3 text-faint" />
            <Link href="/services" className="transition hover:text-brand">
              {t("Services", "सेवाएं")}
            </Link>
            <ArrowRightIcon className="size-3 text-faint" />
            <span className="font-medium text-ink">{L.name}</span>
          </nav>

          <div className="mx-auto mt-6 flex justify-center">
            {SHOP_ART[s.slug] ? (
              <Image
                src={SHOP_ART[s.slug]}
                alt=""
                width={340}
                height={384}
                priority
                className="h-44 w-auto rounded-xl border border-line object-cover shadow-sm md:h-56"
              />
            ) : (
              <Image src={heroArt} alt="" width={88} height={88} priority className="h-20 w-20 object-contain" />
            )}
          </div>

          <span className="chip mt-5">{`0${idx + 1} · ${L.priceLabel}`}</span>
          <h1 className="mx-auto mt-4 max-w-4xl text-balance text-4xl leading-[1.15] tracking-tight md:text-[3.2rem]">
            {L.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{L.heroText}</p>
          <div className="mx-auto mt-8 grid max-w-sm grid-cols-2 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center [&>a:last-child]:col-span-2">
            <a href="#work" className="btn btn-primary">
              {t("See client projects", "क्लाइंट प्रोजेक्ट देखें")}
            </a>
            <a href="#pricing" className="btn btn-ghost">
              {t("Jump to pricing", "कीमतें देखें")}
            </a>
            <a
              href={waLink(`Hi Shreesam, I'm interested in ${s.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> {t("Ask on WhatsApp", "WhatsApp पर पूछें")}
            </a>
          </div>

          <ol className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-3 text-sm font-medium text-muted">
            {[
              ["#work", t("Projects", "प्रोजेक्ट")],
              ["#pricing", t("Pricing", "कीमतें")],
              ["#enquiry", t("Enquire", "पूछताछ")],
            ].map(([href, l], i) => (
              <li key={href} className="flex items-center gap-3">
                <a href={href} className="flex items-center gap-2 transition hover:text-brand">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-pill text-xs font-semibold text-ink">
                    {i + 1}
                  </span>
                  {l}
                </a>
                {i < 2 && <span className="h-px w-8 bg-line" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 1. Projects */}
      <section className="container-x scroll-mt-20 py-16 md:py-20" id="work">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t("Step 1 · Client work", "स्टेप 1 · क्लाइंट का काम")}
            dot="var(--brand)"
            title={
              work.length
                ? t(`${s.name} we have built`, `हमारी बनाई ${L.name}`)
                : t("Projects in development", "प्रोजेक्ट बन रहे हैं")
            }
            text={
              work.length
                ? t(
                    "Real clients, the price they paid and the features we delivered.",
                    "असली क्लाइंट, उन्होंने कितना दिया और हमने क्या-क्या बनाया।"
                  )
                : t(
                    "We are building our first projects in this category now. Book a call and we will walk you through how your system would work.",
                    "इस श्रेणी के पहले प्रोजेक्ट अभी बन रहे हैं। कॉल बुक करें, हम दिखाएंगे कि आपका सिस्टम कैसे काम करेगा।"
                  )
            }
          />
          <Link href="/projects" className="btn btn-ghost">
            {t("All projects", "सभी प्रोजेक्ट")} <ArrowRightUpIcon className="size-4" />
          </Link>
        </div>
        {work.length ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {work.map((p, i) => (
              <ProjectCard key={p.slug} p={p} delay={i * 0.05} />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid items-center gap-6 rounded-2xl border border-line bg-bg-alt p-7 md:grid-cols-[auto_1fr_auto]">
            <Image
              src={heroArt}
              alt=""
              width={72}
              height={72}
              className="h-16 w-16 object-contain"
            />
            <p className="max-w-xl text-muted">
              {t(
                "Want to see a working build first? We can walk you through a live demo on a call.",
                "पहले चलता हुआ सिस्टम देखना है? हम कॉल पर लाइव डेमो दिखा सकते हैं।"
              )}
            </p>
            <CallbackButton source={`service-${s.slug}-demo`} className="btn btn-primary">
              {t("Book a demo call", "डेमो कॉल बुक करें")}
            </CallbackButton>
          </div>
        )}
      </section>

      {/* 2. Pricing */}
      <section className="scroll-mt-20 border-t border-line bg-bg-alt py-16 md:py-20" id="pricing">
        <div className="container-x">
          <SectionHeading
            eyebrow={t("Step 2 · Pricing", "स्टेप 2 · कीमतें")}
            dot="var(--brand)"
            title={
              s.groups.length
                ? t(`${s.name} pricing`, `${L.name}: कीमतें`)
                : t("How we price this work", "इस काम की कीमत कैसे तय होती है")
            }
            text={
              s.groups.length
                ? t(
                    "All prices in Indian rupees. Pick a package and we confirm everything in a written quote.",
                    "सभी कीमतें भारतीय रुपये में। पैकेज चुनें, हम सब कुछ लिखित कोटेशन में पक्का करते हैं।"
                  )
                : t(
                    "Every system is quoted after a short call, because no two businesses run the same way.",
                    "हर सिस्टम की कीमत एक छोटी कॉल के बाद तय होती है, क्योंकि हर बिज़नेस अलग तरीके से चलता है।"
                  )
            }
          />

          {s.groups.length > 0 && (
            <div className="mt-12 space-y-14">
              {s.groups.map((g) => (
                <div key={g.title}>
                  {(s.groups.length > 1 || g.subtitle) && (
                    <div className="mb-8 flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-serif text-2xl text-ink">{g.title}</h3>
                      {g.subtitle && <p className="text-muted">{g.subtitle}</p>}
                    </div>
                  )}
                  <div
                    className={`grid gap-5 ${
                      g.packages.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:max-w-4xl"
                    }`}
                  >
                    {g.packages.map((p, i) => (
                      <Reveal key={p.name} delay={i * 0.05}>
                        <PricingCard
                          pkg={p}
                          serviceSlug={s.slug}
                          lang={lang}
                          active={
                            !!picked && picked === p.name && allPackages.some((x) => x.name === picked)
                          }
                        />
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
              {s.renewalNote && (
                <p className="text-sm text-muted">
                  {s.renewalNote} Domain names are billed at actual cost unless your quote says otherwise.
                </p>
              )}
            </div>
          )}

          {s.offerings && (
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {s.offerings.map((o, i) => (
                <Reveal key={o.title} delay={i * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-7 md:p-9">
                    <div className="relative mb-6 aspect-[3/2] overflow-hidden rounded-xl border border-line/60">
                      <Image
                        src={getPackageArt(o.title, s.slug)}
                        alt={`${o.title} illustration`}
                        fill
                        sizes="(min-width: 1024px) 42vw, 94vw"
                        className="object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-2xl text-ink">{pkgText({ name: o.title }, lang).name}</h3>
                    <p className="mt-2 text-muted">{o.summary}</p>
                    <ul className="mt-7 space-y-5">
                      {o.points.map((pt) => (
                        <li key={pt.title} className="flex gap-3.5">
                          <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-pill text-brand">
                            <CheckIcon className="size-4" />
                          </span>
                          <span>
                            <strong className="block font-semibold text-ink">{pt.title}</strong>
                            <span className="text-sm leading-relaxed text-muted">{pt.text}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <a href="#enquiry" className="btn btn-primary mt-8 self-start">
                      {t("Get a quote", "कोटेशन लें")}
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {s.includes.length > 0 && (
            <div className="mt-14 rounded-2xl border border-line bg-card p-7 md:p-9">
              <h3 className="font-serif text-2xl text-ink">{t("Every package comes with", "हर पैकेज में शामिल")}</h3>
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-ink">
                    <ShieldCheckIcon className="mt-0.5 size-5 shrink-0 text-brand" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-4 text-sm text-muted">
                {t(`GST invoice from ${site.legalName}`, `${site.legalName} से GST इनवॉइस`)}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. FAQ + form */}
      <section className="py-16 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="FAQ" dot="var(--brand)" title={t(`${s.name}: common questions`, `${L.name}: आम सवाल`)} />
            <div className="mt-8">
              <Faq items={s.faqs} />
            </div>
          </div>
          <div id="enquiry" className="scroll-mt-24">
            <span className="chip mb-4" style={{ ["--dot" as string]: "var(--brand)" }}>
              {t("Step 3 · Enquire", "स्टेप 3 · पूछताछ")}
            </span>
            <EnquiryForm
              variant={isBooking ? "booking" : "full"}
              defaultService={s.name}
              packages={s.formPackages}
              source={`service-${s.slug}`}
              title={
                isBooking
                  ? "Start your booking site"
                  : s.quoteOnly
                    ? "Get a custom quote"
                    : `Start your ${s.name.toLowerCase().replace(/s$/, "")}`
              }
              subtitle="We reply on WhatsApp with next steps."
            />
          </div>
        </div>
      </section>

      {/* Browse another category: same icons as the home page, each opening its own page */}
      <section className="border-t border-line bg-bg-alt py-14">
        <div className="container-x">
          <h2 className="text-center text-2xl tracking-tight md:text-3xl">
            {t("Browse another category", "दूसरी श्रेणी देखें")}
          </h2>
          <div className="mt-8">
            <CategoryNav current={s.slug} />
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
