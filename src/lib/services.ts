// Services, packages and FAQs. Prices are in rupees.

export type IconName = "building" | "mic" | "user" | "briefcase" | "cpu";

export type Package = {
  name: string;
  price: number;
  pricePrefix?: string; // e.g. "From"
  priceNote?: string; // e.g. "+ ₹500/month"
  description: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
};

export type PackageGroup = { title: string; subtitle?: string; packages: Package[] };

export type Offering = { title: string; summary: string; points: { title: string; text: string }[] };

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: IconName;
  startingAt?: number;
  priceLabel: string;
  heroTitle: string;
  heroText: string;
  includes: string[];
  groups: PackageGroup[];
  offerings?: Offering[];
  quoteOnly?: boolean;
  renewalNote?: string;
  faqs: { q: string; a: string }[];
  formPackages: string[];
};

export const services: Service[] = [
  {
    slug: "real-estate",
    name: "Real Estate Websites",
    short: "2D and 3D sites for builders and developers, with walkthroughs and project catalogs.",
    icon: "building",
    startingAt: 4000,
    priceLabel: "Starting at ₹4,000",
    heroTitle: "Websites that sell flats before the site visit",
    heroText:
      "Builders and developers get a site that shows every project with BHK sizes, status and location. Pick a clean 2D site, or a 3D walkthrough where buyers move through the rooms on scroll.",
    includes: [
      "Completed and ongoing project catalog with filters",
      "BHK, carpet area and locality on every project",
      "Floating WhatsApp enquiry button",
      "Enquiry form with phone validation",
      "Mobile-first, fast loading pages",
      "Basic on-page SEO for local search",
    ],
    groups: [
      {
        title: "2D websites",
        subtitle: "Clean, fast, image-led sites",
        packages: [
          {
            name: "2D Website",
            price: 4000,
            description: "Design and development. You host it on your own server.",
            features: ["Up to 6 pages", "Project catalog", "WhatsApp + enquiry form", "Source files handed over"],
          },
          {
            name: "2D + Hosting",
            price: 6000,
            priceNote: "+ ₹500/month maintenance",
            description: "We build, deploy and keep it running.",
            features: ["Everything in 2D Website", "Hosting and deployment", "SSL certificate", "Monthly content updates"],
          },
          {
            name: "2D 1-Year Plan",
            price: 8000,
            priceNote: "for the first year, all inclusive",
            description: "Build, hosting and 12 months of maintenance in one payment.",
            features: ["Everything in 2D + Hosting", "12 months maintenance included", "Priority support", "Renews at ₹500/month after year one"],
            highlight: true,
            badge: "Best value",
          },
        ],
      },
      {
        title: "3D websites",
        subtitle: "Multi-layer effects, rendering and walkthroughs",
        packages: [
          {
            name: "3D Website",
            price: 8000,
            priceNote: "+ ₹500/month maintenance",
            description: "Interactive 3D hero with hosting and deployment included.",
            features: ["3D walkthrough or hero scene", "Scroll and drag interactions", "Hosting and deployment", "Project catalog + enquiry funnel"],
          },
          {
            name: "3D 1-Year Plan",
            price: 10000,
            priceNote: "for the first year, all inclusive",
            description: "The full 3D site with 12 months of maintenance in one payment.",
            features: ["Everything in 3D Website", "12 months maintenance included", "Dark and light themes", "Renews at ₹500/month after year one"],
            highlight: true,
            badge: "Most chosen",
          },
        ],
      },
    ],
    renewalNote: "After the first year, maintenance continues at ₹500/month.",
    faqs: [
      { q: "What is the difference between 2D and 3D?", a: "A 2D site uses photos, cards and normal scrolling. A 3D site adds a rendered scene, like a walkthrough of a flat, that visitors move through by scrolling or dragging. 3D takes longer to build and costs more." },
      { q: "What does the ₹500/month cover?", a: "Hosting, SSL, uptime checks, small content changes such as adding a new project or updating prices, and fixes if something breaks." },
      { q: "What happens after the 1-year plan ends?", a: "Maintenance continues at ₹500/month. You can also take the source code and host it yourself." },
      { q: "How long does it take?", a: "It depends on how quickly we get your photos and project details. 3D sites take longer than 2D. We write the go-live date on your quote before we start." },
    ],
    formPackages: ["2D Website (₹4,000)", "2D + Hosting (₹6,000 + ₹500/mo)", "2D 1-Year Plan (₹8,000)", "3D Website (₹8,000 + ₹500/mo)", "3D 1-Year Plan (₹10,000)", "Not sure yet"],
  },
  {
    slug: "artist-booking",
    name: "Artist & Band Booking Sites",
    short: "Landing sites for singers and bands where organisers can book you for fests and events.",
    icon: "mic",
    startingAt: 10000,
    priceLabel: "₹10,000 to ₹20,000",
    heroTitle: "Get booked for fests, weddings and corporate nights",
    heroText:
      "A landing site built around one goal: event organisers seeing your live energy and sending a booking request. Reels, past shows, formats, tech rider and a booking form that lands in your WhatsApp.",
    includes: [
      "Hero with your portrait and band lineup",
      "Live performance reels carousel",
      "Bookable formats: full band, sangeet, acoustic",
      "Booking form with event type, crowd size, date and budget",
      "Press kit and tech rider section",
      "Floating WhatsApp button",
    ],
    groups: [
      {
        title: "Packages",
        packages: [
          {
            name: "Booking Website",
            price: 10000,
            pricePrefix: "From",
            description: "Everything an organiser needs to see before booking you.",
            features: ["Hero, journey timeline and formats", "Reels and photo gallery", "Multi-step booking form", "Press kit and tech rider", "Hosting and deployment"],
          },
          {
            name: "Managed Artist Website",
            price: 20000,
            description: "We run the site for you and post every new show within hours.",
            features: ["Everything in Booking Website", "3D effects and scroll animations", "Built-in gallery we keep updated", "Concert and event updates within hours", "Daily management"],
            highlight: true,
            badge: "Fully managed",
          },
        ],
      },
    ],
    faqs: [
      { q: "Where do booking requests go?", a: "Straight to your WhatsApp with all the details filled in: organiser name, event type, city, date, crowd size and budget." },
      { q: "Can I update my shows myself?", a: "Yes on the Booking Website. On the Managed plan, you send us photos and videos after a show and we put them up within hours." },
      { q: "Does it work for bands, DJs and comedians too?", a: "Yes. The same structure works for any live act that gets booked for events." },
    ],
    formPackages: ["Booking Website (from ₹10,000)", "Managed Artist Website (₹20,000)", "Not sure yet"],
  },
  {
    slug: "portfolio",
    name: "Portfolio Websites",
    short: "Personal sites for students and working professionals that recruiters actually read.",
    icon: "user",
    startingAt: 3000,
    priceLabel: "₹3,000",
    heroTitle: "A portfolio that gets you the interview",
    heroText:
      "Your projects, experience and skills on one fast page, with a CV download and links to GitHub and LinkedIn. Same price whether you are in college or ten years into your career.",
    includes: [
      "Hero with your role and a clear one-line pitch",
      "Projects with screenshots and links",
      "Experience and skills sections",
      "Download CV (PDF) button",
      "GitHub, LinkedIn and email links",
      "Dark and light mode",
    ],
    groups: [
      {
        title: "Pick your track",
        subtitle: "Same price, different layout",
        packages: [
          {
            name: "Student Portfolio",
            price: 3000,
            description: "For freshers and students applying for internships and placements.",
            features: ["Projects and hackathons up front", "Education, coding profiles and skills", "CV download", "Deployed on your own link"],
          },
          {
            name: "Professional Portfolio",
            price: 3000,
            description: "For working professionals, freelancers and consultants.",
            features: ["Work, clients and case studies", "Experience timeline", "Toolbox and certifications", "Contact and CV download"],
            highlight: true,
          },
        ],
      },
    ],
    faqs: [
      { q: "Can I use my own domain?", a: "Yes. If you already own a domain we connect it. If not, we can help you buy one; the domain fee is charged at actual cost." },
      { q: "What do you need from me?", a: "Your CV, a photo, your project links and the role you are targeting. We take it from there." },
      { q: "Can I edit it later?", a: "Yes. You get the source code once the project is paid." },
    ],
    formPackages: ["Student Portfolio (₹3,000)", "Professional Portfolio (₹3,000)"],
  },
  {
    slug: "business-websites",
    name: "Business & Startup Websites",
    short: "Sites for coaching institutes, shops, clinics and startups that bring in enquiries.",
    icon: "briefcase",
    startingAt: 5000,
    priceLabel: "Starting at ₹5,000",
    heroTitle: "Turn your local business into the first result people trust",
    heroText:
      "Coaching institutes, training centres, shops and startups get a site that answers the questions customers ask at the front desk, then sends them to WhatsApp with their question already typed.",
    includes: [
      "Courses, products or services laid out clearly",
      "WhatsApp enquiry funnel with pre-filled messages",
      "Google Map, hours and click-to-call",
      "Reviews and results sections",
      "Hindi + English content if you need it",
      "FAQ written for local search",
    ],
    groups: [
      {
        title: "Packages",
        packages: [
          {
            name: "2D Business Website",
            price: 5000,
            pricePrefix: "From",
            priceNote: "+ ₹2,000/year maintenance",
            description: "Includes the first month of hosting.",
            features: ["Up to 8 pages", "WhatsApp + enquiry funnel", "Map, hours and contact", "Light/dark theme"],
          },
          {
            name: "3D Business Website",
            price: 8000,
            pricePrefix: "From",
            description: "A custom brand UI with 3D elements and animated sections.",
            features: ["3D hero and animated metrics", "Interactive carousels", "Review deck and FAQ", "Hosting and deployment"],
            highlight: true,
            badge: "Stand out",
          },
        ],
      },
    ],
    faqs: [
      { q: "We are a coaching institute. Is this for us?", a: "Yes. Two of our live projects are institutes: Equity Classes in Ranchi and Digishiksha in Raigarh." },
      { q: "Can you add a certificate verification page?", a: "Yes. We built one for Digishiksha so employers can check a student's certificate online." },
      { q: "Do you write the content?", a: "We write the page copy from a short call with you. You review it before it goes live." },
    ],
    formPackages: ["2D Business Website (from ₹5,000)", "3D Business Website (from ₹8,000)", "Not sure yet"],
  },
  {
    slug: "erp-billing",
    name: "ERP, SaaS & Billing Software",
    short: "GST-ready billing, POS and custom ERP built around how your business runs.",
    icon: "cpu",
    priceLabel: "Custom quote",
    heroTitle: "Software built around your counter, not a template",
    heroText:
      "Billing and POS for shops and medical stores, and custom ERP for businesses with stock, staff and branches. We build it around your workflow and you own the data.",
    includes: [],
    groups: [],
    quoteOnly: true,
    offerings: [
      {
        title: "Custom Billing & POS Software",
        summary: "Fast, GST-ready billing built around your counter and workflow, not rigid templates.",
        points: [
          { title: "GST and e-invoice ready", text: "Auto-calculates CGST, SGST and IGST with HSN/SAC codes, e-way bills and tax reports your CA can use." },
          { title: "WhatsApp and thermal receipts", text: "Bills in seconds with barcode scanning, UPI QR and one-tap PDF invoices on WhatsApp." },
          { title: "Udhar and payment tracking", text: "Pending customer balances, automatic payment reminders, and daily cash/UPI summaries on mobile or desktop." },
          { title: "Real-time stock sync", text: "Every sale deducts stock, and you get an alert before fast-moving items run out." },
        ],
      },
      {
        title: "Custom ERP Systems (any sector)",
        summary: "Inventory, billing, staff and accounts from one dashboard.",
        points: [
          { title: "Built for your operations", text: "Designed around how your business works, whether manufacturing, retail, distribution, education or services." },
          { title: "Multi-branch and warehouse control", text: "Live stock across locations, purchase orders, vendor billing, and batch and expiry tracking." },
          { title: "Role-based access", text: "Separate logins for owners, managers, accountants and staff, with automatic cloud backups. The data is yours." },
          { title: "Live profit dashboard", text: "Daily revenue, expenses, receivables and team performance without spreadsheets." },
        ],
      },
    ],
    faqs: [
      { q: "How is pricing decided?", a: "It depends on the modules, number of users and branches. After a call we send a written quote with a fixed price and timeline." },
      { q: "Can it replace the software I use now?", a: "Usually yes. Tell us what you use today and what bothers you about it, and we will tell you on the call what moving over would involve." },
      { q: "Who owns the data?", a: "You do. You can export it any time." },
    ],
    formPackages: ["Billing & POS Software", "Custom ERP", "SaaS product", "Not sure yet"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const generalFaqs = [
  { q: "Is Shreesam a registered company?", a: "Yes. We are a registered company with GSTIN 09AFNFS2720M1ZH, and every project comes with a proper GST invoice." },
  { q: "How do payments work?", a: "You get a written quote first. Payment terms, usually an advance and the balance on delivery, are written on the quote before we start." },
  { q: "Do I get the source code?", a: "Yes. Once the project is fully paid, the code and design files are yours." },
  { q: "Do you work outside Greater Noida?", a: "Yes. We have people in Ranchi and Gurugram, and we work with clients across India over calls and WhatsApp." },
  { q: "How do I reach you fastest?", a: "WhatsApp on +91 78190 17084, or the enquiry form. Both come straight to our team." },
];
