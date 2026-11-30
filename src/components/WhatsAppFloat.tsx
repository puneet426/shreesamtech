"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <Link
      href={waLink("Hi Shreesam team! I'd like to discuss a website / software project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex size-11 items-center justify-center rounded-full border-2 border-brand bg-brand text-white shadow-md transition-colors duration-200 hover:border-[#F5A623] hover:bg-brand-strong focus-visible:ring-2 focus-visible:ring-brand sm:bottom-6 sm:right-6 print:hidden"
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span className="sr-only">WhatsApp us</span>
    </Link>
  );
}
