import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import type { TeamMember } from "@/lib/site";

export function TeamCard({ m, showPhone = false }: { m: TeamMember; showPhone?: boolean }) {
  const initials = m.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition hover:border-muted/50">
      <div className="relative aspect-square overflow-hidden bg-brand-gradient">
        {m.photo ? (
          <Image
            src={m.photo}
            alt={m.name}
            fill
            sizes="(min-width: 1024px) 22vw, 45vw"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-white/95">
            <span className="font-serif text-4xl font-bold tracking-tight">{initials}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-base font-semibold tracking-tight text-ink">{m.name}</p>
        <p className="text-xs font-medium text-brand">{m.role}</p>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{m.experience}</p>
        {(m.note || showPhone || m.instagram) && (
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3 text-xs">
            {showPhone && (
              <>
                <Link
                  href={`tel:+91${m.phone}`}
                  className="inline-flex items-center gap-1 font-mono font-medium text-muted transition hover:text-brand"
                >
                  <PhoneIcon className="size-3.5" /> +91 {m.phone}
                </Link>
                <Link
                  href={`https://wa.me/91${m.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-muted transition hover:text-brand"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" /> Chat
                </Link>
              </>
            )}
            {m.instagram && (
              <Link
                href={m.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-muted transition hover:text-brand"
              >
                <InstagramIcon className="h-3.5 w-3.5" /> Profile
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
