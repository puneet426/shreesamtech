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
  /** Layout preview only. Never shown on the live site. */
  sample?: boolean;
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

// LOCAL PREVIEW ONLY. These show with a "Sample" tag when you run `npm run dev`,
// so you can see every tile as a review card. A production build (Vercel) never
// shows them. Replace each one by adding the client's real message above.
const samples: Testimonial[] = [
  { project: "sunidhi-live", name: "Sunidhi Choudhary", role: "Singer, Sunidhi Live, Ranchi", via: "WhatsApp", sample: true,
    quote: "Sample: Site looks amazing, organisers are already sending bookings on WhatsApp. Thank you team!" },
  { project: "equity-classes", name: "Equity Classes", role: "CA & CS coaching, Ranchi", via: "WhatsApp", sample: true,
    quote: "Sample: Good work and delivered on time. Students and parents liked the new website." },
  { project: "pooja-kamble-portfolio", name: "Pooja Kamble", role: "React developer", via: "WhatsApp", sample: true,
    quote: "Sample: Loved my portfolio, exactly what I wanted. Thanks for the quick changes!" },
  { project: "digishiksha", name: "Digishiksha", role: "Computer institute, Raigarh", via: "WhatsApp", sample: true,
    quote: "Sample: Bahut badhiya kaam, time par website ready ho gayi. Thank you!" },
];
const showSamples = process.env.NODE_ENV === "development";

export function testimonialFor(projectSlug: string) {
  return (
    testimonials.find((t) => t.project === projectSlug) ??
    (showSamples ? samples.find((t) => t.project === projectSlug) : undefined)
  );
}
