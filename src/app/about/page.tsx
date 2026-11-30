import type { Metadata } from "next";
import { CodeBoxIcon, MapPinIcon, ShieldCheckIcon, SmartphoneIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { TeamCard } from "@/components/TeamCard";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { projects } from "@/lib/projects";
import { site, team } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.legalName}: a web and software company based in Greater Noida with team members in Ranchi and Gurugram.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Shreesam"
        title="A small team that ships real websites"
        muted="for real businesses."
        text={`${site.legalName} builds websites and software for builders, institutes, artists, professionals and shops. Our office is in Greater Noida, and our team also covers Ranchi and Gurugram.`}
      />

      <section className="container-x grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { Icon: ShieldCheckIcon, k: "Registered company", v: `GSTIN ${site.gstin}` },
          {
            Icon: CodeBoxIcon,
            k: `${projects.filter((x) => x.price).length} client projects`,
            v: "Real estate, education, music, portfolios",
          },
          { Icon: SmartphoneIcon, k: "5-person team", v: "Development, design and client relations" },
          { Icon: MapPinIcon, k: "3 cities", v: "Greater Noida, Ranchi, Gurugram" },
        ].map(({ Icon, k, v }, i) => (
          <Reveal key={k} delay={i * 0.05}>
            <div className="card h-full p-6">
              <Icon className="size-6 text-brand" />
              <p className="mt-4 text-lg font-bold text-ink">{k}</p>
              <p className="mt-1 text-sm text-muted">{v}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="border-y border-line bg-bg-alt py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="What we do" title="We build the thing that gets you the next client" />
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Most small businesses don&apos;t need a big agency. They need a site that loads fast on a phone, shows their work clearly and sends enquiries to WhatsApp. That is what we build, from ₹3,000 portfolios to 3D walkthrough sites for builders.
            </p>
            <p>
              For businesses that have outgrown spreadsheets, we build GST billing, POS and custom ERP around how they already work.
            </p>
            <p>
              Every price is on this site, every project gets a written quote, and the code is yours when the project is paid.
            </p>
          </div>
        </div>
      </section>

      <section id="team" className="container-x scroll-mt-24 py-20">
        <SectionHeading eyebrow="Our team" title="The people you will work with" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.05}>
              <TeamCard m={m} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
