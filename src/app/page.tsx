import Image from "next/image";
import Link from "next/link";
import { CategoryTabs } from "@/components/CategoryTabs";
import { CallbackButton } from "@/components/CallbackModal";
import { HeroSearch } from "@/components/HeroSearch";
import { ClientWall } from "@/components/ClientWall";
import { HeroStickers } from "@/components/HeroStickers";
import {
  ArrowRightUpIcon,
  CheckIcon,
  CodeBoxIcon,
  GlobeIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  TimeIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { ServiceStreet } from "@/components/ServiceStreet";
import { WhyTabs } from "@/components/WhyTabs";
import { SceneLoader } from "@/components/canvas/SceneLoader";
import { Faq } from "@/components/ui";
import { EDITORIAL_BANNERS } from "@/lib/art";
import { projects } from "@/lib/projects";
import { getT } from "@/lib/i18n-server";
import { services } from "@/lib/services";
import { faqs } from "@/lib/services-hi";
import { site, team, waLink } from "@/lib/site";

const paid = projects.filter((p) => p.price);
const posters = projects.filter((p) => p.poster);
const lowest = Math.min(...services.filter((s) => s.startingAt).map((s) => s.startingAt as number));

export default async function Home() {
  const { lang, t } = await getT();

  return (
    <>
      {/* Hero: luminous mesh backdrop + 2-tier architectural drafting grid + mouse-parallax comic stickers */}
      <section className="relative isolate overflow-hidden border-b border-line bg-bg">
        <Image
          src={EDITORIAL_BANNERS.gradientLight}
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover opacity-85 dark:hidden"
        />
        <Image
          src={EDITORIAL_BANNERS.gradientDark}
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none hidden object-cover opacity-90 dark:block"
        />
        <div
          className="hero-grid-major pointer-events-none absolute inset-0 opacity-40 dark:opacity-20"
          aria-hidden="true"
        />
        <div
          className="hero-grid-minor pointer-events-none absolute inset-0 opacity-25 dark:opacity-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent"
          aria-hidden="true"
        />

        <HeroStickers />

        <div className="container-x relative z-10 pb-20 pt-24 text-center md:py-32 lg:pb-36">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            {t("Web studio · Greater Noida, Uttar Pradesh", "वेब स्टूडियो · ग्रेटर नोएडा, उत्तर प्रदेश")}
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-balance text-[2.3rem] leading-[1.15] tracking-tight text-ink md:text-[3.35rem]">
            {t("Websites with the price written on them.", "वेबसाइट, कीमत पहले से लिखी हुई।")}
            <br />
            <span className="headline-muted">{t("Built by people you can call.", "बनाने वाले लोग, जिन्हें आप कॉल कर सकते हैं।")}</span>
          </h1>
          <div className="mt-9">
            <HeroSearch />
          </div>
          <a
            href="#community"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-card/85 py-1 pl-1 pr-4 text-sm text-ink transition hover:border-brand"
          >
            <Image src="/team/puneet.jpg" alt="" width={28} height={28} sizes="28px" className="size-7 rounded-full object-cover" />
            <span>
              <strong className="font-semibold">{site.community.followers}</strong>{" "}
              {t(`follow our lead dev on ${site.community.handle}`, `लोग ${site.community.handle} पर हमारे लीड डेवलपर को फ़ॉलो करते हैं`)}
            </span>
          </a>
          <p className="mt-5 text-xs text-muted">
            {t(
              "Greater Noida · Noida · Delhi · Gurugram · Ranchi · Online across India",
              "ग्रेटर नोएडा · नोएडा · दिल्ली · गुरुग्राम · रांची · पूरे भारत में ऑनलाइन"
            )}
          </p>
        </div>
      </section>

      {/* Categories & unique package cards */}
      <section className="container-x py-14 md:py-16">
        <CategoryTabs />
      </section>

      {/* Hand-drawn street: each shop opens its service page */}
      <section className="container-x pb-14 md:pb-16">
        <ServiceStreet />
      </section>

      {/* Editorial Promo Banner */}
      <section className="container-x pb-6">
        <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-[#d7eeff]">
          <div className="grid items-center md:min-h-[340px] md:grid-cols-[1.05fr_1fr]">
            <div className="relative z-10 flex flex-col justify-end p-7 text-[#071345] md:p-11">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0e3dbb]">
                {t("From the first call to go-live", "पहली कॉल से लॉन्च तक")}
              </p>
              <h2 className="mt-3 text-[1.95rem] font-bold leading-tight md:text-[2.45rem]">
                {t("Your business,", "दुकान बंद हो,")}
                <br />
                {t("open after closing time.", "बिज़नेस तब भी खुला रहे।")}
              </h2>
              <p className="mt-3 max-w-md text-sm text-[#071345]/80 md:text-base">
                {t(
                  "Design-first websites, interactive 3D walkthroughs, and custom billing software backed by written milestones.",
                  "डिज़ाइन-फ़र्स्ट वेबसाइट, इंटरैक्टिव 3D वॉकथ्रू और कस्टम बिलिंग सॉफ्टवेयर, लिखित माइलस्टोन के साथ।"
                )}
              </p>
            </div>
            <div className="relative min-h-[220px] md:min-h-[340px]">
              <Image
                src={EDITORIAL_BANNERS.promo}
                alt="Hand-drawn blueprint, 3D building block, checklist, and pencil banner"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-right"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#071345]/10 bg-[#0f1117] px-5 py-3 text-sm font-medium text-white md:absolute md:bottom-5 md:right-5 md:rounded-md md:border">
            <span className="flex items-center gap-2">
              <CheckIcon className="size-4 text-sky" /> {t("Prices on the page", "कीमतें पेज पर लिखी हैं")}
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="size-4 text-sky" /> {t("GST invoice included", "GST इनवॉइस शामिल")}
            </span>
          </div>
        </div>
      </section>

      {/* Trust row */}
      <section className="container-x py-12">
        <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-4 text-[0.94rem] font-medium text-ink">
          {[
            [ShieldCheckIcon, t("Registered company", "रजिस्टर्ड कंपनी")],
            [CheckIcon, t("Prices on the page", "कीमतें पेज पर लिखी हैं")],
            [CodeBoxIcon, t("Design before code", "कोड से पहले डिज़ाइन")],
            [SmartphoneIcon, t("Responsive on every screen", "हर स्क्रीन पर सही दिखे")],
            [MapPinIcon, t("Local team · Real people", "लोकल टीम · असली लोग")],
            [TimeIcon, t("On-time written milestones", "समय पर, लिखित माइलस्टोन")],
          ].map(([Icon, label]) => {
            const Cmp = Icon as typeof CheckIcon;
            return (
              <li key={label as string} className="flex items-center gap-2.5">
                <Cmp className="size-4 shrink-0 text-brand" />
                <span>{label as string}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Numbers band */}
      <section className="border-t border-line bg-bg-alt py-20">
        <div className="container-x text-center">
          <span className="chip" style={{ ["--dot" as string]: "var(--brand)" }}>
            {t("From the ground up", "शुरुआत से आख़िर तक")}
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl leading-tight tracking-tight md:text-[2.5rem]">
            {t("Five services.", "पांच सेवाएं।")}
            <br />
            <span className="headline-muted">{t("One team that picks up the phone.", "एक टीम, जो फ़ोन उठाती है।")}</span>
          </h2>
          <p className="mt-4 text-muted">
            {t(
              "Builders, institutes, artists, and students already run on sites we shipped.",
              "बिल्डर, संस्थान, आर्टिस्ट और छात्र पहले से हमारी बनाई साइट्स इस्तेमाल कर रहे हैं।"
            )}
          </p>
          <dl className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {[
              [String(paid.length), t("paid client projects live", "पेड क्लाइंट प्रोजेक्ट लाइव")],
              [`₹${lowest.toLocaleString("en-IN")}`, t("lowest starting price", "सबसे कम शुरुआती कीमत")],
              ["20+", t("years of team engineering experience", "साल का टीम इंजीनियरिंग अनुभव")],
              [site.community.followers, t(`learn tech with ${site.community.handle}`, `${site.community.handle} के साथ टेक सीखें`)],
            ].map(([num, desc]) => (
              <div key={desc} className="flex items-center gap-3.5 text-left">
                <dt className="font-serif text-4xl font-bold text-ink">{num}</dt>
                <dd className="max-w-[10.5rem] text-sm font-medium leading-snug text-muted">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Dark Contrast Process + Interactive R3F 3D Focal Plate */}
      <section className="border-y border-white/10 bg-[#0b0e14] py-20 text-white" id="process">
        <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-sky-200">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5ab4fc]" aria-hidden="true" />
              {t("On paper, before we start", "शुरू करने से पहले, लिखित में")}
            </span>
            <h2 className="mt-4 text-3xl leading-tight tracking-tight text-white md:text-[2.6rem]">
              {t("Five checkpoints.", "पांच चेकपॉइंट।")}
              <br />
              <span className="text-white/55">{t("Every one signed off by you.", "हर एक पर आपकी मंज़ूरी।")}</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">
              {t(
                "Small businesses get burnt by vague quotes and sites that never launch. Every Shreesam build follows five documented checkpoints from first call to go-live.",
                "छोटे बिज़नेस अक्सर अधूरे कोटेशन और कभी लॉन्च न होने वाली साइट्स से परेशान होते हैं। श्रीसम का हर प्रोजेक्ट पहली कॉल से लॉन्च तक पांच लिखित चेकपॉइंट से गुज़रता है।"
              )}
            </p>

            <ol className="mt-9 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                [CodeBoxIcon, t("Written quote", "लिखित कोटेशन"), t("Package, scope, and timeline before payment.", "पेमेंट से पहले पैकेज, काम और समय-सीमा तय।")],
                [GlobeIcon, t("Design approval", "डिज़ाइन अप्रूवल"), t("Approve core screens before code starts.", "कोड शुरू होने से पहले मुख्य स्क्रीन अप्रूव करें।")],
                [SmartphoneIcon, t("Tested everywhere", "हर जगह टेस्टेड"), t("Checked across mobile, tablet, and desktop.", "मोबाइल, टैबलेट और डेस्कटॉप पर जांचा गया।")],
                [ShieldCheckIcon, t("GST invoice", "GST इनवॉइस"), t(`Billed cleanly by ${site.legalName}`, `${site.legalName} द्वारा साफ़ बिलिंग`)],
                [CheckIcon, t("Yours to keep", "हमेशा आपका"), t("Full source code & domain control handed over.", "पूरा सोर्स कोड और डोमेन कंट्रोल आपको सौंपा जाता है।")],
              ].map(([Icon, title, desc], i) => {
                const Cmp = Icon as typeof CheckIcon;
                return (
                  <li key={title as string} className="border-t border-white/15 pt-4">
                    <div className="flex items-center justify-between text-sky-300">
                      <Cmp className="size-4" />
                      <span className="font-mono text-[11px] text-white/45">0{i + 1}</span>
                    </div>
                    <h3 className="mt-3 font-sans text-base font-semibold text-white">
                      {title as string}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{desc as string}</p>
                  </li>
                );
              })}
            </ol>

            <Link
              href="/projects"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              {t("See the work behind it", "इसके पीछे का काम देखें")} <ArrowRightUpIcon className="size-4" />
            </Link>
          </div>

          <div>
            <SceneLoader />
          </div>
        </div>
      </section>

      {/* Why tabs */}
      <section className="container-x py-20">
        <WhyTabs />
      </section>

      {/* Package helper split banner */}
      <section className="container-x pb-20">
        <div className="grid items-center gap-8 rounded-2xl border border-line bg-bg-alt p-7 md:grid-cols-[1fr_340px] md:p-10">
          <div>
            <span className="chip" style={{ ["--dot" as string]: "var(--brand)" }}>
              {t("A good place to start", "शुरुआत के लिए सही जगह")}
            </span>
            <h2 className="mt-4 text-3xl tracking-tight md:text-[2.3rem]">
              {t("Not sure which package is yours?", "पता नहीं कौन-सा पैकेज आपके लिए है?")}
            </h2>
            <p className="mt-3 text-muted">
              {t(
                "Tell us about your business or project goals. We will recommend the right tier and exact timeline.",
                "अपने बिज़नेस या प्रोजेक्ट के लक्ष्य बताइए। हम सही पैकेज और सटीक समय-सीमा सुझाएंगे।"
              )}
            </p>
            <p className="mt-7 font-semibold text-ink">{t("How would you like to start?", "आप कैसे शुरू करना चाहेंगे?")}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <CallbackButton
                source="home-suggest"
                className="flex items-center justify-between rounded-xl border border-line bg-card px-4 py-4 text-left font-semibold text-ink transition hover:border-brand"
              >
                <span>{t("Let Shreesam suggest one", "श्रीसम को सुझाने दें")}</span>
                <ArrowRightUpIcon className="size-4 text-muted" />
              </CallbackButton>
              <Link
                href="/services"
                className="flex items-center justify-between rounded-xl border border-line bg-card px-4 py-4 font-semibold text-ink transition hover:border-brand"
              >
                <span>{t("I'll pick my own package", "मैं ख़ुद पैकेज चुनूंगा")}</span>
                <ArrowRightUpIcon className="size-4 text-muted" />
              </Link>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-line/60 bg-card">
            <Image
              src={EDITORIAL_BANNERS.bigPlans}
              alt="Shreesam custom studio workbench illustration"
              fill
              sizes="(min-width: 768px) 340px, 94vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* @codewith.pt: the audience our full stack lead built teaching system design */}
      <section className="container-x scroll-mt-24 pb-14" id="community" aria-labelledby="community-title">
        <div className="relative overflow-hidden rounded-xl bg-[#071345] text-white">
          <div className="hero-grid-minor pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
          <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14 lg:p-12">
            <a
              href={site.socials.codewithpt}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-7"
              aria-label={t(
                `${site.community.handle} on Instagram, ${site.community.followers} followers`,
                `इंस्टाग्राम पर ${site.community.handle}, ${site.community.followers} फ़ॉलोअर्स`
              )}
            >
              <span className="relative shrink-0 rounded-full p-[3px] ring-[3px] ring-[#F5A623] transition group-hover:ring-white">
                <Image
                  src="/team/puneet.jpg"
                  alt=""
                  width={112}
                  height={112}
                  sizes="112px"
                  className="size-[84px] rounded-full object-cover sm:size-28"
                />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-lg font-semibold sm:text-xl">
                  {site.community.handle}
                  <InstagramIcon className="size-4 text-white/60" />
                </span>
                <span className="block text-sm text-white/70">{site.community.owner}</span>
                <span className="mt-3 flex items-baseline gap-5">
                  <span>
                    <span className="font-serif text-[2rem] font-bold leading-none sm:text-[2.6rem]">{site.community.followers}</span>
                    <span className="ml-1.5 text-sm text-white/70">{t("followers", "फ़ॉलोअर्स")}</span>
                  </span>
                  <span>
                    <span className="font-serif text-xl font-bold leading-none sm:text-2xl">{site.community.posts}</span>
                    <span className="ml-1.5 text-sm text-white/70">{t("posts", "पोस्ट")}</span>
                  </span>
                </span>
                <span className="mt-2 block text-sm text-[#9fd4ff]">{site.community.bio}</span>
              </span>
            </a>

            <div className="lg:border-l lg:border-white/15 lg:pl-14">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5A623]">
                {t("Who'll be writing your code", "आपका कोड कौन लिखेगा")}
              </p>
              <h2 id="community-title" className="mt-3 text-balance text-[1.7rem] leading-tight text-white md:text-[2.2rem]">
                {t(
                  `${site.community.followers} people follow Puneet to learn how real systems are built.`,
                  `${site.community.followers} लोग पुनीत को फ़ॉलो करते हैं, यह सीखने के लिए कि असली सिस्टम कैसे बनते हैं।`
                )}
              </h2>
              <p className="mt-3 max-w-lg text-white/75">
                {t(
                  "He leads full stack work at Shreesam. Watch a few reels, then ask him about your site directly.",
                  "वे श्रीसम में फ़ुल स्टैक काम संभालते हैं। कुछ रील्स देखिए, फिर अपनी साइट के बारे में सीधे उनसे पूछिए।"
                )}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={site.socials.codewithpt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-white text-[#071345] hover:bg-[#F5A623]"
                >
                  <InstagramIcon className="size-4" /> {t("Watch the reels", "रील्स देखें")}
                </a>
                <a
                  href={waLink("Hi Puneet, I found you on @codewith.pt and want a website.", "917819017084")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/30 text-white hover:border-white hover:bg-white/10"
                >
                  <WhatsAppIcon className="size-4" /> {t("Ask Puneet on WhatsApp", "पुनीत से WhatsApp पर पूछें")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The five people a client talks to */}
      <section className="container-x pb-20" aria-labelledby="team-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="chip" style={{ ["--dot" as string]: "var(--brand)" }}>
              {t("The people behind the sites", "साइट्स के पीछे के लोग")}
            </span>
            <h2 id="team-title" className="mt-4 text-3xl tracking-tight md:text-[2.45rem]">
              {t("You'll know who's building it.", "आपको पता होगा, कौन बना रहा है।")}
            </h2>
          </div>
          <Link href="/about#team" className="btn btn-ghost">
            {t("Meet the team", "टीम से मिलें")} <ArrowRightUpIcon className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 divide-y divide-line border-y border-line lg:grid lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {team.map((m) => (
            <li
              key={m.name}
              className="flex items-center gap-4 py-4 lg:flex-col lg:items-start lg:gap-0 lg:px-5 lg:py-6 lg:first:pl-0 lg:last:pr-0"
            >
              <Image
                src={m.photo ?? "/brand/favicon-512.png"}
                alt={m.name}
                width={64}
                height={64}
                sizes="64px"
                className="size-14 shrink-0 rounded-full bg-bg-alt object-cover lg:size-16"
              />
              <div className="min-w-0 flex-1 lg:mt-4">
                <h3 className="font-sans text-[0.95rem] font-semibold leading-snug text-ink">{m.name}</h3>
                <p className="text-sm leading-snug text-muted">{m.role}</p>
                {m.note && <p className="mt-0.5 text-xs font-medium text-brand">{m.note}</p>}
              </div>
              <div className="flex shrink-0 gap-1.5 lg:mt-4">
                <a
                  href={`https://wa.me/91${m.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${m.name}`}
                  title={`WhatsApp ${m.name}`}
                  className="grid size-11 place-items-center rounded-full border border-line text-[#128C4B] transition hover:border-[#128C4B] hover:bg-[#128C4B] hover:text-white dark:text-[#3ccf7a]"
                >
                  <WhatsAppIcon className="size-[18px]" />
                </a>
                <a
                  href={`tel:+91${m.phone}`}
                  aria-label={`${t("Call", "कॉल करें")} ${m.name}`}
                  title={`${t("Call", "कॉल करें")} +91 ${m.phone}`}
                  className="grid size-11 place-items-center rounded-full border border-line text-brand transition hover:border-brand hover:bg-brand hover:text-brand-fg"
                >
                  <PhoneIcon className="size-[18px]" />
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">
          {t(
            "Every project gets one of these five as your point of contact, from the first call to launch day.",
            "हर प्रोजेक्ट को इन पांच में से एक तय संपर्क व्यक्ति मिलता है, पहली कॉल से लॉन्च के दिन तक।"
          )}
        </p>
      </section>

      {/* Every client, with their own words where we have them */}
      <section className="border-t border-line bg-bg-alt py-20" id="stories">
        <div className="container-x">
          <ClientWall lang={lang} />
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x py-20">
        <div className="text-center">
          <span className="chip">FAQ</span>
          <h2 className="mt-4 text-3xl tracking-tight md:text-[2.45rem]">{t("Before you call us", "कॉल करने से पहले")}</h2>
        </div>
        <div className="mx-auto mt-10 max-w-[700px]">
          <Faq items={faqs(lang)} />
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          {t("Still unsure?", "अब भी तय नहीं कर पाए?")}{" "}
          <CallbackButton
            source="home-faq"
            className="font-semibold text-ink underline underline-offset-4 transition hover:text-brand"
          >
            {t("Request a callback", "कॉलबैक मंगवाएं")}
          </CallbackButton>
        </p>
      </section>

      {/* Client showcase strip */}
      <section aria-label={t("Client websites", "क्लाइंट वेबसाइट्स")} className="overflow-hidden border-t border-line bg-bg-alt py-8">
        <div className="animate-marquee flex w-max gap-5">
          {[0, 1].flatMap((n) =>
            posters.map((p) => (
              <Link
                key={`${n}-${p.slug}`}
                href={`/projects/${p.slug}`}
                tabIndex={n ? -1 : undefined}
                aria-hidden={n ? true : undefined}
                className="relative block h-[210px] w-[330px] shrink-0 overflow-hidden rounded-xl border border-line bg-card shadow-xs md:h-[250px] md:w-[390px]"
              >
                <Image
                  src={p.poster!}
                  alt={n ? "" : `${p.name} website`}
                  fill
                  sizes="390px"
                  className="object-cover object-left-top"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold text-white">
                  {p.name}
                </span>
              </Link>
            ))
          )}
        </div>
      </section>
    </>
  );
}
