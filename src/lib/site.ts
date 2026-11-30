// All company details live here. Change them once and every page updates.

export const site = {
  name: "Shreesam",
  legalName: "Shreesam Technology Pvt. Ltd.",
  tagline: "Tech Excellence",
  description:
    "Shreesam builds 2D and 3D websites, portfolios, artist booking sites, and custom ERP and billing software for businesses across India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shreesam.com",
  gstin: "09AFNFS2720M1ZH",
  // Add your CIN here when you have it handy. Leave empty to hide it.
  cin: "",
  email: "contact@shreesam.com",
  phone: "+91 78190 17084",
  phoneRaw: "917819017084",
  whatsapp: "917819017084",
  address: {
    line1: "Office no. 129, Surya Heights",
    line2: "Chipyana, Greater Noida",
    city: "Greater Noida",
    state: "Uttar Pradesh",
    pin: "201009",
    country: "India",
  },
  jurisdiction: "Gautam Buddh Nagar (Greater Noida), Uttar Pradesh",
  socials: {
    instagram: "https://www.instagram.com/shreesamindia",
    linkedin: "https://www.linkedin.com/company/shreesam-technologies/",
    x: "https://x.com/shreesamindia",
    codewithpt: "https://www.instagram.com/codewith.pt",
  },
  community: {
    handle: "@codewith.pt",
    followers: "20.2K",
    posts: 31,
    bio: "System Design explained with animation",
    owner: "Puneet Tiwari",
  },
  grievanceOfficer: { name: "Puneet Tiwari", email: "contact@shreesam.com", phone: "+91 78190 17084" },
};

export type TeamMember = {
  name: string;
  role: string;
  experience: string;
  phone: string;
  photo?: string;
  note?: string;
  instagram?: string;
};

// Order matters: this is the order shown on the About and Contact pages.
export const team: TeamMember[] = [
  { name: "Adwait Kumar", role: "Technical Director", experience: "20+ years in software development", phone: "9318495628", photo: "/team/adwait.jpg", note: "Architecture lead" },
  { name: "Anurag Kumar", role: "Senior Developer", experience: "3+ years", phone: "9471531825", photo: "/team/anurag.jpg", note: "Development lead" },
  { name: "Puneet Tiwari", role: "Full Stack Lead", experience: "3+ years", phone: "7819017084", photo: "/team/puneet.jpg", note: "Project lead", instagram: "https://www.instagram.com/codewith.pt" },
  { name: "Vishnu Shukla", role: "Business Head, Gurugram", experience: "3+ years", phone: "8840577147", photo: "/team/vishnu.jpg", note: "Gurugram enquiries" },
  { name: "Aditya Ojha", role: "Developer & Client Relations", experience: "1+ year", phone: "8858728080", photo: "/team/aditya.jpg", note: "Ranchi enquiries" },
];

export function waLink(text: string, number = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function inr(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}
