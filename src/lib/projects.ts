// Client projects. To use a real poster, put an image in /public/projects
// and set `poster` to its path. Projects without a poster get a designed cover.

export type Project = {
  slug: string;
  name: string;
  client: string;
  service: string; // service slug
  category: string;
  price?: number; // leave out for in-house work
  priceNote?: string;
  location?: string;
  live?: string;
  poster?: string;
  cover: { from: string; to: string; accent: string; label: string };
  summary: string;
  features: { title: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "ss-holdings",
    name: "SS Holdings",
    client: "Sanath Sayyaparaju",
    service: "real-estate",
    category: "3D real estate website",
    price: 10000,
    priceNote: "3D 1-Year Plan",
    location: "Visakhapatnam",
    live: "https://ssholdings.vercel.app/",
    poster: "/projects/ss-holdings.jpg",
    cover: { from: "#1c1714", to: "#3a2c22", accent: "#d9b38c", label: "3D walkthrough" },
    summary:
      "A residential builder's site where buyers glide through a 3D flat (kitchen, lounge, bedroom, bath) on scroll, then browse completed and ongoing projects across Visakhapatnam.",
    features: [
      { title: "3D virtual walkthrough hero", text: "A full-screen 3D interior that visitors move through by scrolling or dragging." },
      { title: "Trust metrics inside the 3D rooms", text: "\"Vastu-compliant design\", \"35+ projects delivered on time\" and \"25 years of trust\" sit on the walls and art frames as the camera passes." },
      { title: "Dark and light themes", text: "A dark-espresso editorial layout with hairline dividers, plus a light mode." },
      { title: "Completed vs ongoing catalog", text: "Status badges, locality tags (Yendada, Madhurawada, East Point Colony), BHK and sq. ft. specs, and build-time proof like \"Built in 16 months\"." },
      { title: "Leadership and Why Us", text: "Managing partners with real portraits, and quality, on-time delivery and all-inclusive pricing explained." },
      { title: "Buyer FAQ for local SEO", text: "Answers to real buyer questions such as ₹6000 vs ₹6500 per sq. ft. and Vastu compliance." },
      { title: "WhatsApp on every screen", text: "A floating enquiry button, even over the 3D scene, plus a validated enquiry form." },
    ],
  },
  {
    slug: "equity-classes",
    name: "Equity Classes",
    client: "Equity Classes, Ranchi",
    service: "business-websites",
    category: "3D website",
    price: 8000,
    location: "Ranchi",
    live: "https://equity-xi-orpin.vercel.app/",
    poster: "/projects/equity-classes.jpg",
    cover: { from: "#1e0b33", to: "#4c1d95", accent: "#fbbf24", label: "CA & CS coaching" },
    summary:
      "A CA and CS coaching institute in Lalpur, Ranchi. Royal purple and gold brand, a 3D emblem, a draggable ring of 53 achievers, and an admission form that opens WhatsApp with the message ready.",
    features: [
      { title: "Custom brand UI and animated metrics", text: "Purple and gold theme, 3D hero emblem, a scrolling course ticker and live proof counters." },
      { title: "CA and CS track layout", text: "Side-by-side program cards from Foundation to Final and CSEET to Professional, with a subject-to-faculty directory." },
      { title: "3D achievers carousel", text: "A draggable circular ring of student photos with a State Topper spotlight card." },
      { title: "Faculty profiles and review deck", text: "Teacher profile pages and a swipeable card switcher of Google reviews." },
      { title: "WhatsApp admission funnel", text: "One-tap course pills build a pre-filled WhatsApp message, with click-to-call, an embedded map and an FAQ." },
    ],
  },
  {
    slug: "sunidhi-live",
    name: "Sunidhi Live",
    client: "Sunidhi Choudhary",
    service: "artist-booking",
    category: "3D artist booking website",
    price: 20000,
    priceNote: "Managed, with show updates within hours",
    location: "Ranchi",
    poster: "/projects/sunidhi-live.jpg",
    cover: { from: "#0a0a0a", to: "#3b0a0a", accent: "#f43f5e", label: "Live music" },
    summary:
      "A booking site for singer Sunidhi Choudhary and her band. We manage it and post new concerts and events within hours, with a built-in gallery.",
    features: [
      { title: "Ink-splash reveal hero", text: "A cutout portrait over large display type and animated paint-splash masks that reveals the full band as you scroll." },
      { title: "Highs & Lows journey timeline", text: "A curved SVG timeline from Class 7 riyaz and college fests to ticketed Dandiya nights and Jharkhand Sthapna Diwas." },
      { title: "3D coverflow reels", text: "Stacked live clips (full band, acoustic set, Diwali stage) so organisers can see the crowd energy." },
      { title: "Bookable formats", text: "Full band concert, wedding sangeet or Dandiya night, and acoustic/unplugged sets." },
      { title: "3-step booking funnel", text: "Organiser info, event type and crowd size, then city, date and budget, ending in a \"Lock in my date\" button." },
      { title: "Press kit and tech rider", text: "Stage plot, mic and monitor list, band lineup, power and green room needs, with a \"Replies on WhatsApp in 24 hrs\" badge." },
    ],
  },
  {
    slug: "pooja-kamble-portfolio",
    name: "Pooja Kamble Portfolio",
    client: "Pooja Kamble",
    service: "portfolio",
    category: "2D static portfolio",
    price: 3000,
    poster: "/projects/pooja-kamble-portfolio.jpg",
    cover: { from: "#0f172a", to: "#1e293b", accent: "#ec4899", label: "React developer" },
    summary:
      "A portfolio for a React developer who builds screens for banks. Dark slate-navy, monospace intro and magenta accents.",
    features: [
      { title: "Positioning hero", text: "A monospace intro with bold type: \"React developer for the screens banks run on.\"" },
      { title: "Editorial portrait card", text: "A clean headshot with an offset magenta backing card." },
      { title: "Two CTAs above the fold", text: "\"See what I've built\" and a one-click CV download." },
      { title: "Career sections", text: "Work, clients, experience, toolbox (React, Redux Toolkit, TypeScript) and contact." },
      { title: "Theme switch and links", text: "Dark/light toggle with GitHub and LinkedIn links." },
    ],
  },
  {
    slug: "puneet-portfolio",
    name: "Puneet Tiwari Portfolio",
    client: "Puneet Tiwari (our full stack lead)",
    service: "portfolio",
    category: "Developer portfolio",
    priceNote: "In-house project",
    live: "https://puneet.occazi.in/",
    poster: "/projects/puneet-portfolio.jpg",
    cover: { from: "#050505", to: "#1a1a2e", accent: "#8b8cff", label: "Full stack developer" },
    summary:
      "The personal portfolio of our full stack lead. A giant-type hero over a wall of tech logos, case studies, live coding stats, a blog and keyboard shortcuts.",
    features: [
      { title: "Bold name hero", text: "Oversized display type over a floating wall of tech logos, with an \"Open to roles\" badge, resume download and contact buttons." },
      { title: "Project case studies", text: "Featured projects (Occazi, PeerReview, Portfolio v4), each with a case study and live link." },
      { title: "Experience and education", text: "Roles, internships and open source work, plus education, in a clean timeline." },
      { title: "Grouped tech stack", text: "Skills split into languages, frontend, backend, databases and cloud tools." },
      { title: "Live stats and blog", text: "GitHub and LeetCode activity sections, and featured blog posts with reading times." },
      { title: "Keyboard shortcuts and search", text: "A search bar on K and a shortcuts panel for keyboard users." },
    ],
  },
  {
    slug: "digishiksha",
    name: "Digishiksha",
    client: "Digishiksha, Raigarh",
    service: "business-websites",
    category: "2D website + hosting",
    price: 5000,
    priceNote: "incl. 1 month hosting, + ₹2,000/year maintenance",
    location: "Raigarh",
    poster: "/projects/digishiksha.jpg",
    cover: { from: "#0b1a33", to: "#12305e", accent: "#22d3ee", label: "Computer institute" },
    summary:
      "A computer training institute on Kotra Road, Raigarh. Hindi + English site with online certificate verification and a fees enquiry funnel on WhatsApp.",
    features: [
      { title: "Hindi + English", text: "A Hindi headline, \"सीखें डिजिटल, बनें बेहतर।\", with English course details and a local address tag." },
      { title: "Certificate verification", text: "Students and employers can check institute certificates online." },
      { title: "Course and degree directory", text: "Tally Prime with GST, MS Office, Advanced Excel, DTP and typing, plus ITI, DCA, PGDCA, BCA and B.Sc. IT admissions." },
      { title: "Admission and fees funnel", text: "\"Ask fees on WhatsApp\" above the fold, a floating WhatsApp button, an announcement bar and click-to-call." },
      { title: "Circuit-themed UI", text: "Dark navy blueprint background with circuit line art and a light/dark switch." },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsFor(service: string) {
  return projects.filter((p) => p.service === service);
}
