// Real client messages only, copied exactly as they were sent (keep emojis and
// spelling). Never write or "improve" a quote on a client's behalf.
//
// To add one: paste it into the matching entry below. `project` must be the
// project's slug from projects.ts. Every client already shows on the site;
// adding a quote turns their card into a testimonial card.
//
// {
//   quote: "Paste the message here",
//   name: "Client's name",
//   role: "Business, City",
//   project: "equity-classes",
//   via: "WhatsApp",            // WhatsApp, Google review, Instagram DM, call...
//   date: "2026-11",            // optional, month it was sent
//   rating: 5,                  // optional: only if the client actually gave stars (e.g. a Google review)
// },

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  project?: string;
  via: string;
  date?: string;
  /** Only when the client really gave a star rating (Google review etc). */
  rating?: number;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Thanks buddy, great work ❤️ Nice to see you finish the work fast, efficient and with patience.",
    name: "Sanath Sayyaparaju",
    role: "SS Holdings, Visakhapatnam",
    project: "ss-holdings",
    via: "WhatsApp",
  },
  // Waiting for: Equity Classes (Ranchi), Sunidhi Live (Ranchi),
  // Pooja Kamble, Digishiksha (Raigarh).
];

export function testimonialFor(projectSlug: string) {
  return testimonials.find((t) => t.project === projectSlug);
}
