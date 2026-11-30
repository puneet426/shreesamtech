import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { TeamCard } from "@/components/TeamCard";
import { PageHero, SectionHeading } from "@/components/ui";
import { site, team, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.legalName}. Office in Greater Noida, enquiries in Ranchi and Gurugram. Call or WhatsApp ${site.phone}.`,
};

const mapQuery = encodeURIComponent(`Surya Heights, Chipyana, Greater Noida ${site.address.pin}`);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about"
        muted="your project."
        text="Call, WhatsApp or fill the form. We reply with a clear price and next steps."
      />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <a
            href={waLink("Hi Shreesam, I'd like to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-xl bg-[#25D366] p-5 text-white transition hover:brightness-95"
          >
            <WhatsAppIcon className="h-9 w-9" />
            <span>
              <strong className="block text-lg font-semibold">Chat on WhatsApp</strong>
              <span className="text-sm text-white/90">{site.phone}</span>
            </span>
          </a>
          {[
            {
              Icon: MapPinIcon,
              t: "Head office",
              v: (
                <>
                  {site.address.line1},
                  <br />
                  {site.address.line2}, {site.address.state} {site.address.pin}
                </>
              ),
            },
            {
              Icon: PhoneIcon,
              t: "Phone",
              v: (
                <a href={`tel:+${site.phoneRaw}`} className="transition hover:text-brand">
                  {site.phone}
                </a>
              ),
            },
            {
              Icon: MailIcon,
              t: "Email",
              v: (
                <a href={`mailto:${site.email}`} className="transition hover:text-brand">
                  {site.email}
                </a>
              ),
            },
          ].map(({ Icon, t, v }) => (
            <div key={t} className="card flex gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-surface-2 text-brand">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold text-ink">{t}</p>
                <p className="mt-0.5 text-sm text-muted">{v}</p>
              </div>
            </div>
          ))}
          <div className="overflow-hidden rounded-xl border border-line bg-card">
            <iframe
              title="Shreesam office on Google Maps"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div id="enquiry" className="scroll-mt-24">
          <EnquiryForm
            source="contact-page"
            title="Send us an enquiry"
            subtitle="Takes a minute. You can send it on WhatsApp right after."
          />
        </div>
      </section>

      <section className="border-t border-line bg-bg-alt py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Talk to a person"
            title="Our team and direct numbers"
            text="Call whoever is closest to you. For Ranchi, reach Aditya; for Gurugram, reach Vishnu."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((m) => (
              <div key={m.name} className="flex flex-col">
                <TeamCard m={m} showPhone />
                {m.note && (
                  <p className="mt-2 text-center font-mono text-[11px] font-medium uppercase tracking-wider text-brand">
                    {m.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
