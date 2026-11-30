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
      className="group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#1a9c4b] bg-[#25D366] text-white shadow-sm transition-transform duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-brand sm:bottom-6 sm:right-6 print:hidden"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="sr-only">WhatsApp us</span>
    </Link>
  );
}
