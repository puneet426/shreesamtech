// Knowledge base for the site chatbot. Every answer comes from the site's own
// data (services.ts, projects.ts, site.ts, terms and refund policy). Prices are
// read from services.ts, so changing a price there updates the bot too.
//
// To add a question: add an entry with English + Hindi text and keywords people
// might type (English, Hinglish and Hindi). More keywords = better matching.

import { projects } from "./projects";
import { services, type Service } from "./services";
import { pkg, svc } from "./services-hi";
import { inr, site, team } from "./site";

export type KbLink = { label: string; labelHi: string; href: string };
export type KbEntry = {
  id: string;
  topic: Topic;
  q: string;
  qHi: string;
  a: string;
  aHi: string;
  keywords: string[];
  links?: KbLink[];
  /** ids of good next questions */
  next?: string[];
};
export type Topic = "start" | "pricing" | "services" | "process" | "payment" | "company" | "work" | "support";

const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const L = {
  services: { label: "All services & prices", labelHi: "सभी सेवाएं और कीमतें", href: "/services" },
  projects: { label: "See our work", labelHi: "हमारा काम देखें", href: "/projects" },
  contact: { label: "Contact page", labelHi: "संपर्क पेज", href: "/contact" },
  quote: { label: "Get a written quote", labelHi: "लिखित कोटेशन लें", href: "/contact#enquiry" },
  whatsapp: { label: "WhatsApp us", labelHi: "WhatsApp करें", href: wa("Hi Shreesam, I have a question about a website.") },
  refund: { label: "Refund policy", labelHi: "रिफ़ंड पॉलिसी", href: "/refund-policy" },
  terms: { label: "Terms", labelHi: "नियम और शर्तें", href: "/terms" },
  team: { label: "Meet the team", labelHi: "टीम से मिलें", href: "/about#team" },
  privacy: { label: "Privacy policy", labelHi: "प्राइवेसी पॉलिसी", href: "/privacy-policy" },
} satisfies Record<string, KbLink>;
const svcLink = (slug: string): KbLink => {
  const s = services.find((x) => x.slug === slug)!;
  return { label: `${s.name} page`, labelHi: `${svc(s, "hi").name} पेज`, href: `/services/${slug}` };
};

function priceLines(s: Service, lang: "en" | "hi") {
  const lines = s.groups.flatMap((g) =>
    g.packages.map((p) => {
      const l = pkg(p, lang);
      return `• ${l.name}: ${l.pricePrefix ? `${l.pricePrefix} ` : ""}${inr(p.price)}${l.priceNote ? ` (${l.priceNote})` : ""}`;
    })
  );
  return lines.join("\n");
}

function servicePriceEntry(slug: string, keywords: string[], extraEn = "", extraHi = ""): KbEntry {
  const s = services.find((x) => x.slug === slug)!;
  const hi = svc(s, "hi");
  return {
    id: `price-${slug}`,
    topic: "pricing",
    q: `How much does ${/^[aeiou]/i.test(s.name) ? "an" : "a"} ${s.name.replace(/s$/, "").toLowerCase()} cost?`,
    qHi: `${hi.name} की कीमत कितनी है?`,
    a: `${s.name}: ${s.priceLabel}.\n${priceLines(s, "en")}${extraEn ? `\n\n${extraEn}` : ""}\n\nGST is extra as applicable, and your written quote is final.`,
    aHi: `${hi.name}: ${hi.priceLabel}।\n${priceLines(s, "hi")}${extraHi ? `\n\n${extraHi}` : ""}\n\nGST नियम के अनुसार अलग से लगता है, और आपका लिखित कोटेशन ही अंतिम होता है।`,
    keywords: [...keywords, "price", "cost", "charges", "rate", "kitna", "कीमत", "how much"],
    links: [svcLink(slug), L.quote],
  };
}

const paid = projects.filter((p) => p.price);
const lowest = Math.min(...services.filter((s) => s.startingAt).map((s) => s.startingAt as number));
const teamLinesEn = team.map((m) => `• ${m.name}, ${m.role} (${m.experience})${m.note ? `, ${m.note}` : ""}`).join("\n");
const teamLinesHi = team.map((m) => `• ${m.name}, ${m.role} (${m.experience})`).join("\n");

export const KB: KbEntry[] = [
  // ---------------- start
  {
    id: "hello",
    topic: "start",
    q: "Hi, what can you help me with?",
    qHi: "नमस्ते, आप किस बारे में मदद कर सकते हैं?",
    a: `Hi! I'm Shreesam's help desk. Ask me about prices, packages, timelines, payments, or our past work.\n\nWe build:\n• Real estate websites (2D and 3D)\n• Artist & band booking sites\n• Portfolio websites\n• Business & startup websites\n• ERP, billing and POS software`,
    aHi: `नमस्ते! मैं श्रीसम का हेल्प डेस्क हूं। कीमत, पैकेज, समय, पेमेंट या हमारे पुराने काम के बारे में पूछिए।\n\nहम बनाते हैं:\n• रियल एस्टेट वेबसाइट (2D और 3D)\n• आर्टिस्ट और बैंड बुकिंग साइट\n• पोर्टफोलियो वेबसाइट\n• बिज़नेस और स्टार्टअप वेबसाइट\n• ERP, बिलिंग और POS सॉफ्टवेयर`,
    keywords: ["who are you", "what is shreesam", "about you", "hi", "hello", "hey", "namaste", "namaskar", "help", "start", "नमस्ते", "हेलो", "मदद", "kya karte ho", "what do you do", "hii", "hiii", "helo", "hlo", "hey there", "good morning", "good afternoon", "good evening", "gm", "ram ram", "jai shree ram", "radhe radhe", "salaam", "sat sri akal", "hola", "anyone there", "koi hai", "कोई है", "सुप्रभात"],
    next: ["what-services", "price-overview", "how-start"],
  },
  {
    id: "how-are-you",
    topic: "start",
    q: "How are you?",
    qHi: "आप कैसे हैं?",
    a: "Doing well, thanks for asking! What are you planning to build? A website, a portfolio, or billing software?",
    aHi: "बढ़िया, पूछने के लिए धन्यवाद! आप क्या बनवाना चाहते हैं? वेबसाइट, पोर्टफोलियो या बिलिंग सॉफ्टवेयर?",
    keywords: ["how are you", "how r u", "how are u", "kaise ho", "kaisa hai", "kese ho", "kya haal", "what's up", "whats up", "wassup", "sup", "कैसे हो", "कैसे हैं", "क्या हाल"],
    next: ["what-services", "which-package"],
  },
  {
    id: "thanks",
    topic: "start",
    q: "Thank you",
    qHi: "धन्यवाद",
    a: "You're welcome! If you'd like a written quote, message us on WhatsApp or fill the enquiry form. Anything else I can answer?",
    aHi: "आपका स्वागत है! लिखित कोटेशन चाहिए तो WhatsApp करें या पूछताछ फॉर्म भरें। और कुछ पूछना है?",
    keywords: ["thanks", "thank you", "thankyou", "thank u", "thanku", "thx", "ty", "tysm", "dhanyavad", "dhanyawad", "shukriya", "shukria", "धन्यवाद", "शुक्रिया", "great", "nice", "awesome", "cool", "helpful", "perfect", "badhiya", "बढ़िया"],
    links: [L.whatsapp, L.quote],
    next: ["how-start", "past-work"],
  },
  {
    id: "ok",
    topic: "start",
    q: "Okay",
    qHi: "ठीक है",
    a: "Got it. Want to see prices, our past work, or talk to someone directly?",
    aHi: "ठीक है। कीमतें देखनी हैं, हमारा काम, या सीधे किसी से बात करनी है?",
    keywords: ["ok", "okay", "okk", "k", "hmm", "hm", "fine", "alright", "got it", "yes", "yeah", "yup", "haan", "han", "ha", "achha", "accha", "acha", "theek", "thik", "theek hai", "ठीक", "ठीक है", "अच्छा", "हां", "हाँ"],
    next: ["price-overview", "past-work", "contact"],
  },
  {
    id: "no",
    topic: "start",
    q: "No, that's all",
    qHi: "नहीं, बस इतना ही",
    a: "No problem. Whenever you're ready, WhatsApp us on " + site.phone + " and a real person will reply.",
    aHi: "कोई बात नहीं। जब भी तैयार हों, " + site.phone + " पर WhatsApp करें, असली इंसान जवाब देगा।",
    keywords: ["no", "nope", "nah", "nahi", "nai", "that's all", "thats all", "nothing", "bas", "bas itna", "नहीं", "बस", "कुछ नहीं"],
    links: [L.whatsapp],
  },
  {
    id: "bye",
    topic: "start",
    q: "Bye",
    qHi: "अलविदा",
    a: "Bye, and thanks for stopping by! You can reopen this chat anytime, or reach us on WhatsApp at " + site.phone + ".",
    aHi: "अलविदा, आने के लिए धन्यवाद! यह चैट कभी भी फिर खोल सकते हैं, या " + site.phone + " पर WhatsApp करें।",
    keywords: ["bye", "byee", "goodbye", "good bye", "see you", "see ya", "tata", "alvida", "chalo", "good night", "gn", "अलविदा", "बाय", "फिर मिलेंगे"],
    links: [L.whatsapp],
  },
  {
    id: "bot-human",
    topic: "start",
    q: "Am I talking to a bot or a person?",
    qHi: "मैं बॉट से बात कर रहा हूं या इंसान से?",
    a: "I'm an automatic help desk that answers common questions from Shreesam's own price list and policies. For anything else, tap below and a real person from the team will reply on WhatsApp.",
    aHi: "मैं एक ऑटोमैटिक हेल्प डेस्क हूं जो श्रीसम की अपनी कीमतों और पॉलिसी से आम सवालों के जवाब देता हूं। बाकी किसी भी बात के लिए नीचे टैप करें, टीम का असली इंसान WhatsApp पर जवाब देगा।",
    keywords: ["bot", "robot", "ai", "chatbot", "are you human", "real person", "human", "talk to human", "talk to person", "agent", "representative", "insaan", "insan", "इंसान", "बॉट", "असली इंसान", "someone", "kisi se baat"],
    links: [L.whatsapp, L.contact],
  },
  {
    id: "reply-time",
    topic: "support",
    q: "When will you reply? What are your working hours?",
    qHi: "आप कब जवाब देंगे? आपका काम का समय क्या है?",
    a: "WhatsApp is the fastest way to reach us, and we usually reply the same day. Calls work too: " + site.phone + ". If we miss your call, request a callback and we'll ring you back.",
    aHi: "हमसे संपर्क का सबसे तेज़ तरीका WhatsApp है, हम आमतौर पर उसी दिन जवाब देते हैं। कॉल भी कर सकते हैं: " + site.phone + "। कॉल न उठे तो कॉलबैक मंगवाइए, हम वापस कॉल करेंगे।",
    keywords: ["working hours", "office hours", "timing", "timings", "open", "available", "reply", "response time", "when will you reply", "sunday", "weekend", "holiday", "kab reply", "jawab", "जवाब", "टाइमिंग", "खुला"],
    links: [L.whatsapp],
  },
  {
    id: "callback",
    topic: "support",
    q: "Can you call me?",
    qHi: "क्या आप मुझे कॉल कर सकते हैं?",
    a: "Yes. Use the 'Request a callback' button on any page and leave your number, or send a WhatsApp message saying when suits you.",
    aHi: "हां। किसी भी पेज पर 'कॉलबैक' बटन से अपना नंबर छोड़िए, या WhatsApp पर बताइए कि कब कॉल करें।",
    keywords: ["call me", "callback", "call back", "phone me", "ring me", "mujhe call", "call karo", "कॉल करो", "कॉलबैक", "मुझे कॉल", "meeting", "google meet", "zoom", "video call", "meet"],
    links: [L.whatsapp, L.contact],
  },
  {
    id: "redesign",
    topic: "services",
    q: "Can you redesign my existing website?",
    qHi: "क्या आप मेरी मौजूदा वेबसाइट को नया बना सकते हैं?",
    a: "Yes. Send us the link on WhatsApp and tell us what's not working. We'll suggest the closest package and give you a written quote. Domain transfer help is included.",
    aHi: "हां। WhatsApp पर लिंक भेजिए और बताइए क्या ठीक नहीं है। हम सही पैकेज सुझाकर लिखित कोटेशन देंगे। डोमेन ट्रांसफ़र में मदद भी करेंगे।",
    keywords: ["redesign", "revamp", "old website", "existing website", "current website", "new look", "improve website", "fix my website", "slow website", "purani website", "पुरानी वेबसाइट", "नया डिज़ाइन"],
    links: [L.whatsapp, L.quote],
  },
  {
    id: "tech",
    topic: "services",
    q: "Which technology do you use? Do you use WordPress?",
    qHi: "आप कौन सी टेक्नोलॉजी इस्तेमाल करते हैं? WordPress?",
    a: "Mostly hand-coded sites with React and Next.js, which load fast and are hard to hack, plus three.js for 3D. If you specifically need WordPress, tell us and we'll say whether it suits your project.",
    aHi: "ज़्यादातर React और Next.js से हाथ से कोड की गई साइट्स, जो तेज़ चलती हैं और हैक करना मुश्किल होता है, और 3D के लिए three.js। अगर आपको ख़ास तौर पर WordPress चाहिए, तो बताइए, हम बताएंगे कि वह आपके प्रोजेक्ट के लिए ठीक है या नहीं।",
    keywords: ["technology", "tech stack", "stack", "wordpress", "wix", "react", "next.js", "nextjs", "node", "php", "html", "framework", "which language", "kis me banate", "टेक्नोलॉजी"],
  },
  {
    id: "extras",
    topic: "services",
    q: "Do you do logo design, social media or ads?",
    qHi: "क्या आप लोगो, सोशल मीडिया या ऐड्स का काम करते हैं?",
    a: "Our listed services are websites and software. Logo, social media and ad campaigns aren't part of our packages, but ask on WhatsApp and we'll tell you honestly if we can help.",
    aHi: "हमारी तय सेवाएं वेबसाइट और सॉफ्टवेयर हैं। लोगो, सोशल मीडिया और ऐड कैंपेन हमारे पैकेज में नहीं हैं, पर WhatsApp पर पूछिए, हम ईमानदारी से बताएंगे कि मदद कर सकते हैं या नहीं।",
    keywords: ["logo", "logo design", "branding", "social media", "instagram page", "facebook ads", "google ads", "ads", "marketing", "digital marketing", "video editing", "graphic design", "लोगो", "मार्केटिंग", "ऐड"],
    links: [L.whatsapp],
  },
  {
    id: "careers",
    topic: "company",
    q: "Are you hiring? Can I do an internship?",
    qHi: "क्या आप हायर कर रहे हैं? क्या इंटर्नशिप मिल सकती है?",
    a: `Email your CV and project links to ${site.email} with "Job" or "Internship" in the subject. If there's an opening that fits, we'll get in touch.`,
    aHi: `अपना CV और प्रोजेक्ट लिंक ${site.email} पर भेजिए, सब्जेक्ट में "Job" या "Internship" लिखें। सही जगह खाली होगी तो हम संपर्क करेंगे।`,
    keywords: ["hiring", "job", "jobs", "career", "careers", "vacancy", "internship", "intern", "work with you", "join", "naukri", "नौकरी", "इंटर्नशिप", "वैकेंसी"],
  },
  {
    id: "complaint",
    topic: "support",
    q: "I have a problem with my website / a complaint",
    qHi: "मेरी वेबसाइट में दिक्कत है / शिकायत है",
    a: `Sorry about that. WhatsApp us on ${site.phone} with your site name and a screenshot, and we'll look at it. For formal complaints, our grievance officer is ${site.grievanceOfficer.name} (${site.grievanceOfficer.email}).`,
    aHi: `माफ़ कीजिए। ${site.phone} पर साइट का नाम और स्क्रीनशॉट WhatsApp करें, हम देखेंगे। औपचारिक शिकायत के लिए हमारे शिकायत अधिकारी ${site.grievanceOfficer.name} (${site.grievanceOfficer.email}) हैं।`,
    keywords: ["problem", "issue", "complaint", "not working", "site down", "website down", "broken", "error", "bug", "help me", "dikkat", "kharab", "दिक्कत", "शिकायत", "खराब", "बंद"],
    links: [L.whatsapp],
  },
  {
    id: "what-services",
    topic: "services",
    q: "What services do you offer?",
    qHi: "आप कौन-कौन सी सेवाएं देते हैं?",
    a: services.map((s) => `• ${s.name}: ${s.priceLabel}`).join("\n") + "\n\nTap a service below to see packages, features and client projects.",
    aHi: services.map((s) => `• ${svc(s, "hi").name}: ${svc(s, "hi").priceLabel}`).join("\n") + "\n\nपैकेज, फ़ीचर और क्लाइंट प्रोजेक्ट देखने के लिए नीचे किसी सेवा पर टैप करें।",
    keywords: ["services", "service", "offer", "what do you build", "what you make", "kya banate", "सेवाएं", "सेवा", "क्या बनाते", "work type", "options"],
    links: [L.services, svcLink("real-estate"), svcLink("business-websites")],
    next: ["price-overview", "which-package"],
  },
  {
    id: "price-overview",
    topic: "pricing",
    q: "What are your prices?",
    qHi: "आपकी कीमतें क्या हैं?",
    a: `Our cheapest package starts at ${inr(lowest)}.\n` + services.map((s) => `• ${s.name}: ${s.priceLabel}`).join("\n") + "\n\nAll prices are in rupees. GST is extra as applicable.",
    aHi: `हमारा सबसे सस्ता पैकेज ${inr(lowest)} से शुरू होता है।\n` + services.map((s) => `• ${svc(s, "hi").name}: ${svc(s, "hi").priceLabel}`).join("\n") + "\n\nसभी कीमतें रुपये में हैं। GST नियम के अनुसार अलग से।",
    keywords: ["price", "prices", "cost", "rate", "rates", "charges", "fees", "how much", "kitna", "kitne", "kitna lagega", "paisa", "budget", "pricing", "कीमत", "दाम", "कितना", "कितने", "खर्च", "पैसे", "चार्ज", "rate list", "cheap", "sasta", "सस्ता", "minimum"],
    links: [L.services],
    next: ["price-real-estate", "price-portfolio", "price-business-websites"],
  },
  {
    id: "which-package",
    topic: "services",
    q: "Which package should I choose?",
    qHi: "मुझे कौन-सा पैकेज लेना चाहिए?",
    a: "Quick guide:\n• Builder or property developer → Real Estate (2D from ₹4,000, 3D from ₹8,000)\n• Singer, band, DJ → Artist Booking (from ₹10,000)\n• Student or job seeker → Portfolio (₹3,000)\n• Shop, clinic, coaching, startup → Business Website (from ₹5,000)\n• Need billing, stock or staff software → ERP & Billing (custom quote)\n\nStill unsure? Tell us about your business on WhatsApp and we'll recommend one.",
    aHi: "जल्दी समझिए:\n• बिल्डर या प्रॉपर्टी डेवलपर → रियल एस्टेट (2D ₹4,000 से, 3D ₹8,000 से)\n• गायक, बैंड, DJ → आर्टिस्ट बुकिंग (₹10,000 से)\n• छात्र या नौकरी ढूंढ रहे हैं → पोर्टफोलियो (₹3,000)\n• दुकान, क्लीनिक, कोचिंग, स्टार्टअप → बिज़नेस वेबसाइट (₹5,000 से)\n• बिलिंग, स्टॉक या स्टाफ़ सॉफ्टवेयर → ERP और बिलिंग (कस्टम कोटेशन)\n\nफिर भी तय नहीं? WhatsApp पर अपना बिज़नेस बताइए, हम सुझा देंगे।",
    keywords: ["which package", "which plan", "best package", "recommend", "suggest", "konsa", "kaunsa", "कौन-सा", "कौनसा", "सुझाव", "best for me", "confused", "not sure", "samajh nahi"],
    links: [L.whatsapp, L.services],
  },
  {
    id: "how-start",
    topic: "process",
    q: "How do I get started?",
    qHi: "शुरुआत कैसे करें?",
    a: "Three ways:\n1. WhatsApp us on " + site.phone + "\n2. Fill the enquiry form on the Contact page\n3. Request a callback from any page\n\nWe send a written quote with package, scope and go-live date. Work starts after the advance is paid.",
    aHi: "तीन तरीके:\n1. " + site.phone + " पर WhatsApp करें\n2. संपर्क पेज पर पूछताछ फॉर्म भरें\n3. किसी भी पेज से कॉलबैक मंगवाएं\n\nहम पैकेज, काम और लॉन्च की तारीख़ के साथ लिखित कोटेशन भेजते हैं। एडवांस मिलने के बाद काम शुरू होता है।",
    keywords: ["start", "get started", "begin", "order", "book", "hire", "want website", "need website", "website banwana", "banwani hai", "chahiye", "शुरू", "शुरुआत", "वेबसाइट चाहिए", "बनवाना", "ऑर्डर", "proceed", "next step"],
    links: [L.whatsapp, L.quote],
    next: ["payment-terms", "timeline"],
  },

  // ---------------- pricing per service
  servicePriceEntry(
    "real-estate",
    ["real estate", "builder", "property", "flat", "apartment", "developer", "realty", "construction", "plot", "रियल एस्टेट", "बिल्डर", "प्रॉपर्टी", "फ्लैट"],
    "After the first year, maintenance continues at ₹500/month.",
    "पहले साल के बाद मेंटेनेंस ₹500/महीना पर जारी रहता है।"
  ),
  servicePriceEntry(
    "artist-booking",
    ["artist", "singer", "band", "dj", "musician", "comedian", "performer", "booking site", "gig", "concert", "आर्टिस्ट", "गायक", "बैंड", "सिंगर"]
  ),
  servicePriceEntry(
    "portfolio",
    ["portfolio", "resume", "cv", "student", "fresher", "job", "placement", "internship", "personal website", "developer portfolio", "पोर्टफोलियो", "छात्र", "स्टूडेंट", "नौकरी", "रिज़्यूमे"],
    "Same price for students and working professionals.",
    "छात्रों और नौकरीपेशा लोगों के लिए कीमत एक ही है।"
  ),
  servicePriceEntry(
    "business-websites",
    ["business", "startup", "shop", "clinic", "doctor", "coaching", "institute", "school", "restaurant", "cafe", "gym", "salon", "company website", "बिज़नेस", "दुकान", "क्लीनिक", "कोचिंग", "स्टार्टअप", "संस्थान"]
  ),
  {
    id: "price-erp",
    topic: "pricing",
    q: "How much does billing or ERP software cost?",
    qHi: "बिलिंग या ERP सॉफ्टवेयर कितने का है?",
    a: "Billing, POS and ERP are quoted after a short call, because the price depends on the modules, number of users and branches. You get a written quote with a fixed price and timeline.",
    aHi: "बिलिंग, POS और ERP की कीमत एक छोटी कॉल के बाद तय होती है, क्योंकि यह मॉड्यूल, यूज़र्स और ब्रांच की संख्या पर निर्भर करती है। आपको तय कीमत और समय-सीमा के साथ लिखित कोटेशन मिलता है।",
    keywords: ["erp", "billing", "pos", "software", "saas", "inventory", "stock", "gst billing", "invoice software", "medical store", "accounting", "बिलिंग", "सॉफ्टवेयर", "स्टॉक", "इनवॉइस"],
    links: [svcLink("erp-billing"), L.quote],
    next: ["erp-features", "data-own"],
  },

  // ---------------- services detail
  {
    id: "2d-vs-3d",
    topic: "services",
    q: "What is the difference between 2D and 3D websites?",
    qHi: "2D और 3D वेबसाइट में क्या फ़र्क है?",
    a: "A 2D site uses photos, cards and normal scrolling. A 3D site adds a rendered scene, like a walkthrough of a flat, that visitors move through by scrolling or dragging. 3D takes longer to build and costs more (real estate 3D from ₹8,000 vs 2D from ₹4,000).",
    aHi: "2D साइट में फ़ोटो, कार्ड और सामान्य स्क्रॉल होता है। 3D साइट में एक रेंडर किया हुआ सीन होता है, जैसे फ्लैट का वॉकथ्रू, जिसमें विज़िटर स्क्रॉल या ड्रैग करके घूमते हैं। 3D बनाने में ज़्यादा समय और कीमत लगती है (रियल एस्टेट 3D ₹8,000 से, 2D ₹4,000 से)।",
    keywords: ["2d", "3d", "difference", "walkthrough", "3d website", "animation", "फ़र्क", "अंतर", "3डी", "2डी"],
    links: [svcLink("real-estate")],
  },
  {
    id: "erp-features",
    topic: "services",
    q: "What can your billing / ERP software do?",
    qHi: "आपका बिलिंग / ERP सॉफ्टवेयर क्या-क्या करता है?",
    a: "Billing & POS: GST and e-invoice ready (CGST/SGST/IGST, HSN codes, e-way bills), barcode scanning, UPI QR, WhatsApp and thermal receipts, udhar tracking with reminders, and live stock sync.\n\nERP: multi-branch and warehouse stock, purchase orders, batch and expiry tracking, separate logins for owner/manager/accountant/staff, cloud backups, and a live profit dashboard.",
    aHi: "बिलिंग और POS: GST और ई-इनवॉइस रेडी (CGST/SGST/IGST, HSN कोड, ई-वे बिल), बारकोड स्कैनिंग, UPI QR, WhatsApp और थर्मल रसीद, उधार ट्रैकिंग और रिमाइंडर, और लाइव स्टॉक।\n\nERP: कई ब्रांच और गोदाम का स्टॉक, परचेज़ ऑर्डर, बैच और एक्सपायरी ट्रैकिंग, मालिक/मैनेजर/अकाउंटेंट/स्टाफ़ के अलग लॉगिन, क्लाउड बैकअप और लाइव प्रॉफ़िट डैशबोर्ड।",
    keywords: ["features", "gst", "e-invoice", "barcode", "udhar", "credit", "upi", "receipt", "multi branch", "warehouse", "expiry", "dashboard", "उधार", "बारकोड", "फ़ीचर"],
    links: [svcLink("erp-billing")],
  },
  {
    id: "erp-replace",
    topic: "services",
    q: "Can your software replace the billing software I use now?",
    qHi: "क्या आपका सॉफ्टवेयर मेरे मौजूदा बिलिंग सॉफ्टवेयर की जगह ले सकता है?",
    a: "Usually yes. Tell us what you use today and what bothers you about it, and on the call we'll tell you what moving over would involve.",
    aHi: "आमतौर पर हां। बताइए अभी आप क्या इस्तेमाल करते हैं और उसमें क्या परेशानी है, कॉल पर हम बता देंगे कि बदलने में क्या-क्या लगेगा।",
    keywords: ["replace", "tally", "busy", "vyapar", "marg", "migrate", "switch", "current software", "बदलना", "टैली"],
    links: [L.quote],
  },
  {
    id: "booking-requests",
    topic: "services",
    q: "Where do booking requests from my artist site go?",
    qHi: "मेरी आर्टिस्ट साइट से बुकिंग रिक्वेस्ट कहां आती है?",
    a: "Straight to your WhatsApp with the details filled in: organiser name, event type, city, date, crowd size and budget. On the Managed plan we also post your new shows and photos within hours.",
    aHi: "सीधे आपके WhatsApp पर, पूरी जानकारी के साथ: आयोजक का नाम, इवेंट का प्रकार, शहर, तारीख़, भीड़ और बजट। मैनेज्ड प्लान में हम आपके नए शो और फ़ोटो कुछ ही घंटों में डाल देते हैं।",
    keywords: ["booking request", "enquiry", "organiser", "event", "managed", "update shows", "बुकिंग", "इवेंट"],
    links: [svcLink("artist-booking")],
  },
  {
    id: "portfolio-needs",
    topic: "services",
    q: "What do you need from me for a portfolio?",
    qHi: "पोर्टफोलियो के लिए आपको मुझसे क्या चाहिए?",
    a: "Your CV, a photo, your project links and the role you're targeting. We take it from there. You can use your own domain, and you get the source code once paid.",
    aHi: "आपका CV, एक फ़ोटो, प्रोजेक्ट लिंक और जिस रोल के लिए आप अप्लाई कर रहे हैं। बाकी हम संभाल लेते हैं। आप अपना डोमेन इस्तेमाल कर सकते हैं, और पेमेंट के बाद सोर्स कोड आपका।",
    keywords: ["portfolio need", "what do you need", "requirements", "documents", "kya chahiye", "क्या चाहिए", "ज़रूरत"],
    links: [svcLink("portfolio")],
  },
  {
    id: "ecommerce",
    topic: "services",
    q: "Do you build online stores / e-commerce sites?",
    qHi: "क्या आप ऑनलाइन स्टोर / ई-कॉमर्स साइट बनाते हैं?",
    a: "Online stores aren't one of our listed packages. Tell us what you want to sell and how you want to take payments, and we'll tell you honestly whether we can build it and what it would cost.",
    aHi: "ऑनलाइन स्टोर हमारे तय पैकेज में नहीं है। बताइए आप क्या बेचना चाहते हैं और पेमेंट कैसे लेना चाहते हैं, हम ईमानदारी से बताएंगे कि बना सकते हैं या नहीं और कितना लगेगा।",
    keywords: ["shopify", "store", "woocommerce", "products", "ecommerce", "e-commerce", "online store", "shop online", "cart", "sell products", "payment gateway", "shopify", "ऑनलाइन स्टोर", "ई-कॉमर्स"],
    links: [{ label: "Ask on WhatsApp", labelHi: "WhatsApp पर पूछें", href: wa("Hi Shreesam, can you build an online store for me?") }],
  },
  {
    id: "mobile-app",
    topic: "services",
    q: "Do you make mobile apps?",
    qHi: "क्या आप मोबाइल ऐप बनाते हैं?",
    a: "Our listed services are websites and web software. Every site we build works on mobile, tablet and desktop. If you need an Android or iOS app, describe it on WhatsApp and we'll tell you if it's something we take on.",
    aHi: "हमारी तय सेवाएं वेबसाइट और वेब सॉफ्टवेयर हैं। हमारी हर साइट मोबाइल, टैबलेट और डेस्कटॉप पर चलती है। Android या iOS ऐप चाहिए तो WhatsApp पर बताइए, हम बताएंगे कि यह काम हम लेते हैं या नहीं।",
    keywords: ["app", "mobile app", "android", "ios", "application", "play store", "ऐप", "मोबाइल ऐप"],
    links: [L.whatsapp],
  },
  {
    id: "mobile-friendly",
    topic: "services",
    q: "Will my website work on mobile?",
    qHi: "क्या मेरी वेबसाइट मोबाइल पर चलेगी?",
    a: "Yes. Every site is built mobile-first and tested on mobile, tablet and desktop before go-live.",
    aHi: "हां। हर साइट पहले मोबाइल के हिसाब से बनती है और लॉन्च से पहले मोबाइल, टैबलेट और डेस्कटॉप पर टेस्ट होती है।",
    keywords: ["mobile", "responsive", "phone", "tablet", "mobile friendly", "मोबाइल", "फ़ोन"],
  },
  {
    id: "hindi-site",
    topic: "services",
    q: "Can my website be in Hindi?",
    qHi: "क्या मेरी वेबसाइट हिंदी में बन सकती है?",
    a: "Yes. We build Hindi + English sites. Digishiksha in Raigarh is one example, with a Hindi headline and English course details.",
    aHi: "हां। हम हिंदी + इंग्लिश साइट बनाते हैं। रायगढ़ का डिजिशिक्षा इसका एक उदाहरण है, जिसमें हिंदी हेडलाइन और इंग्लिश में कोर्स की जानकारी है।",
    keywords: ["hindi", "language", "bilingual", "हिंदी", "हिन्दी", "भाषा"],
    links: [{ label: "Digishiksha project", labelHi: "डिजिशिक्षा प्रोजेक्ट", href: "/projects/digishiksha" }],
  },
  {
    id: "seo",
    topic: "services",
    q: "Will my site show up on Google?",
    qHi: "क्या मेरी साइट Google पर दिखेगी?",
    a: "We set up basic on-page SEO for local search and write FAQs that match what people search. Nobody can honestly guarantee a specific ranking, and we don't.",
    aHi: "हम लोकल सर्च के लिए बेसिक ऑन-पेज SEO सेट करते हैं और ऐसे FAQ लिखते हैं जो लोग सर्च करते हैं। कोई भी ईमानदारी से तय रैंकिंग की गारंटी नहीं दे सकता, और हम भी नहीं देते।",
    keywords: ["seo", "google", "ranking", "search", "first page", "rank", "गूगल", "रैंकिंग", "सर्च"],
  },
  {
    id: "content",
    topic: "process",
    q: "Do you write the website content?",
    qHi: "क्या वेबसाइट का कंटेंट आप लिखते हैं?",
    a: "Yes. We write the page copy from a short call with you, and you review it before it goes live. You send us photos, logos and details like prices or project info.",
    aHi: "हां। एक छोटी कॉल के बाद हम पेज का कंटेंट लिखते हैं, और लॉन्च से पहले आप उसे देख लेते हैं। फ़ोटो, लोगो और कीमत जैसी जानकारी आप भेजते हैं।",
    keywords: ["content", "copy", "text", "write", "writing", "kaun likhega", "कंटेंट", "लिखेगा", "photos", "images"],
  },

  // ---------------- process
  {
    id: "timeline",
    topic: "process",
    q: "How long does it take to build a website?",
    qHi: "वेबसाइट बनने में कितना समय लगता है?",
    a: "It depends on the package and how quickly we get your photos and details. 3D sites take longer than 2D. We write the go-live date on your quote before we start, and delays in your content or feedback move that date.",
    aHi: "यह पैकेज पर और आपकी फ़ोटो व जानकारी कितनी जल्दी मिलती है, उस पर निर्भर करता है। 3D साइट में 2D से ज़्यादा समय लगता है। लॉन्च की तारीख़ हम शुरू करने से पहले कोटेशन पर लिख देते हैं, और कंटेंट या फ़ीडबैक में देरी से तारीख़ आगे खिसकती है।",
    keywords: ["time", "how long", "days", "weeks", "deadline", "delivery", "fast", "urgent", "kitne din", "kab tak", "समय", "कितने दिन", "कब तक", "डिलीवरी", "जल्दी"],
    next: ["how-start", "process-steps"],
  },
  {
    id: "process-steps",
    topic: "process",
    q: "What is your process?",
    qHi: "आपका काम करने का तरीका क्या है?",
    a: "Five checkpoints:\n1. Written quote: package, scope and timeline before payment\n2. Design approval: you approve the main screens before code starts\n3. Tested everywhere: mobile, tablet and desktop\n4. GST invoice from " + site.legalName + "\n5. Yours to keep: source code and domain control handed over",
    aHi: "पांच चेकपॉइंट:\n1. लिखित कोटेशन: पेमेंट से पहले पैकेज, काम और समय तय\n2. डिज़ाइन अप्रूवल: कोड से पहले आप मुख्य स्क्रीन अप्रूव करते हैं\n3. हर जगह टेस्ट: मोबाइल, टैबलेट और डेस्कटॉप\n4. " + site.legalName + " से GST इनवॉइस\n5. हमेशा आपका: सोर्स कोड और डोमेन कंट्रोल आपको",
    keywords: ["process", "steps", "how it works", "workflow", "procedure", "तरीका", "प्रक्रिया", "कैसे काम", "kaise kaam"],
  },
  {
    id: "revisions",
    topic: "process",
    q: "How many changes / revisions do I get?",
    qHi: "कितने बदलाव / रिविज़न मिलते हैं?",
    a: "Your quote says how many revision rounds are included. A design or page counts as approved once you confirm it in writing (WhatsApp or email counts). New pages or features after that are quoted separately.",
    aHi: "आपके कोटेशन में लिखा होता है कि कितने रिविज़न राउंड शामिल हैं। कोई डिज़ाइन या पेज तब अप्रूव माना जाता है जब आप लिखित में (WhatsApp या ईमेल) पुष्टि करते हैं। उसके बाद नए पेज या फ़ीचर का अलग कोटेशन बनता है।",
    keywords: ["revision", "revisions", "changes", "edit", "modify", "change design", "badlav", "बदलाव", "रिविज़न", "सुधार"],
    links: [L.terms],
  },
  {
    id: "edit-later",
    topic: "support",
    q: "Can I update the website myself later?",
    qHi: "क्या बाद में मैं ख़ुद वेबसाइट अपडेट कर सकता हूं?",
    a: "Yes. Once the project is fully paid you get the source code. On a maintenance plan we make small content changes for you, like adding a project, updating text or swapping images.",
    aHi: "हां। पूरा पेमेंट होने पर आपको सोर्स कोड मिलता है। मेंटेनेंस प्लान में छोटे बदलाव हम कर देते हैं, जैसे नया प्रोजेक्ट जोड़ना, टेक्स्ट बदलना या फ़ोटो बदलना।",
    keywords: ["update myself", "edit later", "change later", "admin panel", "cms", "khud", "ख़ुद", "अपडेट"],
  },

  // ---------------- payment
  {
    id: "payment-terms",
    topic: "payment",
    q: "How do payments work?",
    qHi: "पेमेंट कैसे होता है?",
    a: "You get a written quote first. The payment schedule, usually an advance and the balance on delivery, is written on it. We start after the advance. The site goes live, or files are handed over, after full payment.",
    aHi: "पहले आपको लिखित कोटेशन मिलता है। पेमेंट का तरीका, आमतौर पर एडवांस और डिलीवरी पर बाकी, उसी पर लिखा होता है। एडवांस मिलने पर काम शुरू होता है। पूरा पेमेंट होने पर साइट लाइव होती है या फ़ाइलें सौंपी जाती हैं।",
    keywords: ["payment", "pay", "advance", "installment", "emi", "how to pay", "upi", "bank transfer", "पेमेंट", "भुगतान", "एडवांस", "किस्त"],
    links: [L.terms],
    next: ["gst", "refund"],
  },
  {
    id: "gst",
    topic: "payment",
    q: "Do you give a GST invoice?",
    qHi: "क्या आप GST इनवॉइस देते हैं?",
    a: `Yes. Every project is billed by ${site.legalName} with a proper GST invoice. GSTIN: ${site.gstin}. GST is charged as applicable on top of the listed prices.`,
    aHi: `हां। हर प्रोजेक्ट का बिल ${site.legalName} की तरफ़ से सही GST इनवॉइस के साथ बनता है। GSTIN: ${site.gstin}। लिखी कीमतों पर GST नियम के अनुसार लगता है।`,
    keywords: ["gst", "invoice", "bill", "gstin", "tax", "registered", "जीएसटी", "इनवॉइस", "बिल", "टैक्स"],
  },
  {
    id: "quote-validity",
    topic: "payment",
    q: "How long is a quote valid?",
    qHi: "कोटेशन कितने दिन तक मान्य रहता है?",
    a: "Quotes are valid for 15 days unless they say otherwise. The written quote is final, and website prices are starting or package prices.",
    aHi: "कोटेशन 15 दिन तक मान्य रहता है, जब तक उसमें कुछ और न लिखा हो। लिखित कोटेशन ही अंतिम है, और वेबसाइट पर लिखी कीमतें शुरुआती या पैकेज कीमतें हैं।",
    keywords: ["quote valid", "validity", "quotation", "estimate", "कोटेशन", "मान्य"],
  },
  {
    id: "discount",
    topic: "payment",
    q: "Can I get a discount?",
    qHi: "क्या डिस्काउंट मिल सकता है?",
    a: "Our prices are written on the site so everyone pays the same for the same package. The 1-year plans are the best value, since they bundle the build, hosting and 12 months of maintenance in one payment.",
    aHi: "हमारी कीमतें साइट पर लिखी हैं ताकि एक ही पैकेज के लिए सब एक जैसा दें। 1-साल प्लान सबसे फ़ायदेमंद हैं, क्योंकि इनमें बिल्ड, होस्टिंग और 12 महीने का मेंटेनेंस एक ही पेमेंट में आता है।",
    keywords: ["discount", "offer", "deal", "cheaper", "negotiate", "kam", "less price", "डिस्काउंट", "छूट", "ऑफ़र", "कम"],
    links: [svcLink("real-estate")],
  },
  {
    id: "third-party",
    topic: "payment",
    q: "Are domain and other costs included?",
    qHi: "क्या डोमेन और बाकी खर्च शामिल हैं?",
    a: "Domain names, paid plugins, stock media, and SMS or WhatsApp API charges are billed at actual cost unless your quote includes them. These third-party costs can't be refunded.",
    aHi: "डोमेन, पेड प्लगइन, स्टॉक मीडिया, और SMS या WhatsApp API का खर्च असल कीमत पर लगता है, जब तक कोटेशन में शामिल न हो। ये थर्ड-पार्टी खर्च रिफ़ंड नहीं होते।",
    keywords: ["domain", "domain cost", "extra cost", "hidden charges", "plugin", "third party", "included", "डोमेन", "एक्स्ट्रा", "छिपा"],
    next: ["hosting"],
  },
  {
    id: "refund",
    topic: "payment",
    q: "What is your refund policy?",
    qHi: "आपकी रिफ़ंड पॉलिसी क्या है?",
    a: "• Cancel after design has started: we keep the amount for work done and refund the rest.\n• After delivery or go-live: the project fee isn't refundable.\n• If we cancel for reasons on our side: we refund everything for work not delivered.\n• Approved refunds are paid within 7 to 10 working days. We reply to requests within 3 working days.",
    aHi: "• डिज़ाइन शुरू होने के बाद कैंसल: किए गए काम की रकम रखकर बाकी लौटाते हैं।\n• डिलीवरी या लॉन्च के बाद: प्रोजेक्ट फ़ीस वापस नहीं होती।\n• अगर हमारी वजह से कैंसल हो: जो काम नहीं हुआ उसका पूरा पैसा लौटाते हैं।\n• मंज़ूर रिफ़ंड 7 से 10 कामकाजी दिनों में मिलता है। रिक्वेस्ट का जवाब 3 कामकाजी दिनों में।",
    keywords: ["refund", "money back", "cancel", "cancellation", "return", "paise wapas", "रिफ़ंड", "पैसे वापस", "कैंसल", "वापसी"],
    links: [L.refund],
  },

  // ---------------- support / hosting
  {
    id: "hosting",
    topic: "support",
    q: "Do you provide hosting?",
    qHi: "क्या आप होस्टिंग देते हैं?",
    a: "Yes, on most packages. For example: Real Estate 2D + Hosting is ₹6,000 + ₹500/month, and the 1-year plans include hosting for 12 months. The plain 2D Website (₹4,000) is for people who host it on their own server.",
    aHi: "हां, ज़्यादातर पैकेज में। जैसे: रियल एस्टेट 2D + होस्टिंग ₹6,000 + ₹500/महीना, और 1-साल प्लान में 12 महीने की होस्टिंग शामिल है। सिर्फ़ 2D वेबसाइट (₹4,000) उनके लिए है जो अपने सर्वर पर होस्ट करते हैं।",
    keywords: ["hosting", "server", "deploy", "ssl", "live", "online", "होस्टिंग", "सर्वर"],
    next: ["maintenance"],
  },
  {
    id: "maintenance",
    topic: "support",
    q: "What does maintenance cover?",
    qHi: "मेंटेनेंस में क्या-क्या आता है?",
    a: "Keeping the site online, SSL, security updates, uptime checks, fixes if something breaks, and small content changes such as adding a project, updating text or prices, or swapping images. New pages, new features and redesigns are quoted separately.\n\nYou can cancel a monthly plan with 15 days' notice and we'll help move the site to your own hosting.",
    aHi: "साइट ऑनलाइन रखना, SSL, सिक्योरिटी अपडेट, अपटाइम चेक, कुछ टूटे तो ठीक करना, और छोटे बदलाव जैसे नया प्रोजेक्ट जोड़ना, टेक्स्ट या कीमत बदलना, फ़ोटो बदलना। नए पेज, नए फ़ीचर और रीडिज़ाइन का अलग कोटेशन बनता है।\n\nमासिक प्लान 15 दिन के नोटिस पर कैंसल कर सकते हैं, और हम साइट को आपकी होस्टिंग पर ले जाने में मदद करेंगे।",
    keywords: ["maintenance", "support", "500", "monthly", "per month", "amc", "after delivery", "मेंटेनेंस", "सपोर्ट", "महीना"],
    next: ["after-year"],
  },
  {
    id: "after-year",
    topic: "support",
    q: "What happens after the 1-year plan ends?",
    qHi: "1-साल प्लान ख़त्म होने के बाद क्या होता है?",
    a: "Maintenance continues at ₹500/month unless you cancel. You can also take the source code and host it yourself.",
    aHi: "जब तक आप कैंसल न करें, मेंटेनेंस ₹500/महीना पर जारी रहता है। आप सोर्स कोड लेकर ख़ुद भी होस्ट कर सकते हैं।",
    keywords: ["renew", "renewal", "after one year", "after 1 year", "next year", "रिन्यू", "एक साल बाद"],
  },
  {
    id: "source-code",
    topic: "support",
    q: "Do I get the source code?",
    qHi: "क्या मुझे सोर्स कोड मिलेगा?",
    a: "Yes. Once you've paid in full, you own the final design and the code written for your project. Open-source libraries and licensed assets stay under their own licences.",
    aHi: "हां। पूरा पेमेंट होने पर फ़ाइनल डिज़ाइन और आपके प्रोजेक्ट के लिए लिखा गया कोड आपका है। ओपन-सोर्स लाइब्रेरी और लाइसेंस वाले एसेट अपने लाइसेंस के तहत रहते हैं।",
    keywords: ["source code", "code", "ownership", "own", "files", "github", "सोर्स कोड", "कोड", "मालिक"],
  },
  {
    id: "data-own",
    topic: "support",
    q: "Who owns the data in the software?",
    qHi: "सॉफ्टवेयर का डेटा किसका होता है?",
    a: "You do. You can export it any time, and ERP systems come with automatic cloud backups.",
    aHi: "आपका। आप कभी भी एक्सपोर्ट कर सकते हैं, और ERP सिस्टम में ऑटोमैटिक क्लाउड बैकअप होता है।",
    keywords: ["data", "who owns", "backup", "export", "डेटा", "बैकअप"],
  },
  {
    id: "own-domain",
    topic: "support",
    q: "Can I use my own domain name?",
    qHi: "क्या मैं अपना डोमेन इस्तेमाल कर सकता हूं?",
    a: "Yes. If you already own a domain we connect it. If not, we help you buy one; the domain fee is charged at actual cost.",
    aHi: "हां। अगर आपके पास डोमेन है तो हम उसे जोड़ देंगे। नहीं है तो ख़रीदने में मदद करेंगे; डोमेन की फ़ीस असल कीमत पर लगती है।",
    keywords: ["own domain", "my domain", ".com", ".in", "custom domain", "website name", "अपना डोमेन"],
  },

  // ---------------- company
  {
    id: "registered",
    topic: "company",
    q: "Is Shreesam a registered company?",
    qHi: "क्या श्रीसम एक रजिस्टर्ड कंपनी है?",
    a: `Yes. ${site.legalName}, GSTIN ${site.gstin}. Every project comes with a proper GST invoice.`,
    aHi: `हां। ${site.legalName}, GSTIN ${site.gstin}। हर प्रोजेक्ट के साथ सही GST इनवॉइस मिलता है।`,
    keywords: ["about shreesam", "about company", "shreesam", "company", "registered", "legit", "genuine", "trust", "fake", "real company", "pvt ltd", "रजिस्टर्ड", "भरोसा", "असली"],
    links: [{ label: "About us", labelHi: "हमारे बारे में", href: "/about" }],
  },
  {
    id: "location",
    topic: "company",
    q: "Where are you located?",
    qHi: "आप कहां स्थित हैं?",
    a: `Head office: ${site.address.line1}, ${site.address.line2}, ${site.address.state} ${site.address.pin}.\n\nWe have people in Greater Noida, Gurugram and Ranchi, and work with clients across India over calls and WhatsApp.`,
    aHi: `मुख्य कार्यालय: ${site.address.line1}, ${site.address.line2}, ${site.address.state} ${site.address.pin}।\n\nहमारी टीम ग्रेटर नोएडा, गुरुग्राम और रांची में है, और हम पूरे भारत में कॉल और WhatsApp से क्लाइंट्स के साथ काम करते हैं।`,
    keywords: ["where", "location", "address", "office", "city", "noida", "greater noida", "delhi", "gurugram", "gurgaon", "ranchi", "near me", "पता", "कहां", "ऑफ़िस", "शहर", "नोएडा", "दिल्ली", "रांची"],
    links: [L.contact],
  },
  {
    id: "outside",
    topic: "company",
    q: "Do you work with clients outside your city?",
    qHi: "क्या आप दूसरे शहरों के क्लाइंट्स के साथ काम करते हैं?",
    a: "Yes. Clients so far are in Visakhapatnam, Ranchi and Raigarh, among others. We work over calls and WhatsApp anywhere in India.",
    aHi: "हां। अब तक के क्लाइंट विशाखापत्तनम, रांची और रायगढ़ जैसे शहरों में हैं। हम पूरे भारत में कॉल और WhatsApp से काम करते हैं।",
    keywords: ["work in", "do you work", "mumbai", "bangalore", "bengaluru", "pune", "hyderabad", "kolkata", "chennai", "jaipur", "lucknow", "patna", "abroad", "usa", "outside", "other city", "remote", "online", "anywhere", "india", "bahar", "दूसरे शहर", "ऑनलाइन", "बाहर"],
  },
  {
    id: "team",
    topic: "company",
    q: "Who is on your team?",
    qHi: "आपकी टीम में कौन-कौन है?",
    a: `${teamLinesEn}\n\nEvery project gets a dedicated point of contact from this team.`,
    aHi: `${teamLinesHi}\n\nहर प्रोजेक्ट को इस टीम से एक तय संपर्क व्यक्ति मिलता है।`,
    keywords: ["team", "who", "people", "developer", "founder", "owner", "director", "staff", "employees", "टीम", "कौन", "डेवलपर", "मालिक"],
    links: [L.team],
  },
  {
    id: "contact",
    topic: "company",
    q: "How can I contact you?",
    qHi: "आपसे संपर्क कैसे करूं?",
    a: `• WhatsApp / call: ${site.phone}\n• Email: ${site.email}\n• Or fill the enquiry form, or request a callback.\n\nGurugram enquiries: Vishnu Shukla. Ranchi enquiries: Aditya Ojha.`,
    aHi: `• WhatsApp / कॉल: ${site.phone}\n• ईमेल: ${site.email}\n• या पूछताछ फॉर्म भरें, या कॉलबैक मंगवाएं।\n\nगुरुग्राम के लिए: विष्णु शुक्ला। रांची के लिए: आदित्य ओझा।`,
    keywords: ["contact", "phone", "number", "phone no", "mobile no", "contact no", "whatsapp no", "your number", "call", "email", "mail", "whatsapp", "reach", "talk", "baat", "संपर्क", "नंबर", "फ़ोन", "कॉल", "ईमेल", "बात"],
    links: [L.whatsapp, L.contact],
  },
  {
    id: "community",
    topic: "company",
    q: "What is @codewith.pt?",
    qHi: "@codewith.pt क्या है?",
    a: `${site.community.handle} is our tech-learning community on Instagram with ${site.community.followers} followers, run by our full stack lead Puneet Tiwari.`,
    aHi: `${site.community.handle} इंस्टाग्राम पर हमारी टेक सीखने की कम्युनिटी है, ${site.community.followers} फ़ॉलोअर्स के साथ, जिसे हमारे फ़ुल स्टैक लीड पुनीत तिवारी चलाते हैं।`,
    keywords: ["codewith", "codewith.pt", "instagram", "learn", "community", "course", "सीखना", "इंस्टाग्राम"],
    links: [{ label: "@codewith.pt", labelHi: "@codewith.pt", href: site.socials.codewithpt }],
  },
  {
    id: "privacy",
    topic: "company",
    q: "What do you do with my details?",
    qHi: "आप मेरी जानकारी का क्या करते हैं?",
    a: "We use your details only to reply to your enquiry. The public site doesn't use advertising or tracking cookies.",
    aHi: "आपकी जानकारी सिर्फ़ आपकी पूछताछ का जवाब देने के लिए इस्तेमाल होती है। पब्लिक साइट पर विज्ञापन या ट्रैकिंग कुकीज़ नहीं हैं।",
    keywords: ["privacy", "data safe", "personal data", "cookies", "spam", "प्राइवेसी", "जानकारी", "सुरक्षित"],
    links: [L.privacy],
  },

  // ---------------- work
  {
    id: "past-work",
    topic: "work",
    q: "Can I see your past work?",
    qHi: "क्या मैं आपका पुराना काम देख सकता हूं?",
    a: `Yes, ${paid.length} paying client projects so far:\n` + paid.map((p) => `• ${p.name}${p.location ? `, ${p.location}` : ""}: ${p.category}, ${inr(p.price!)}`).join("\n"),
    aHi: `हां, अब तक ${paid.length} पेड क्लाइंट प्रोजेक्ट:\n` + paid.map((p) => `• ${p.name}${p.location ? `, ${p.location}` : ""}: ${p.category}, ${inr(p.price!)}`).join("\n"),
    keywords: ["work", "portfolio of work", "projects", "examples", "samples", "demo", "clients", "past work", "previous", "kaam dikhao", "काम", "प्रोजेक्ट", "उदाहरण", "सैंपल", "डेमो", "क्लाइंट"],
    links: [L.projects],
  },
  {
    id: "reviews",
    topic: "work",
    q: "What do your clients say?",
    qHi: "आपके क्लाइंट क्या कहते हैं?",
    a: "Sanath Sayyaparaju (SS Holdings, Visakhapatnam) on WhatsApp: \"Thanks buddy, great work ❤️ Nice to see you finish the work fast, efficient and with patience.\"\n\nYou can also open our clients' live sites from the Our Work page and judge for yourself.",
    aHi: "सनथ सय्यपराजु (SS होल्डिंग्स, विशाखापत्तनम) ने WhatsApp पर लिखा: \"Thanks buddy, great work ❤️ Nice to see you finish the work fast, efficient and with patience.\"\n\nहमारा काम पेज से आप क्लाइंट्स की लाइव साइट्स खोलकर ख़ुद भी परख सकते हैं।",
    keywords: ["review", "reviews", "testimonial", "feedback", "rating", "clients say", "experience", "रिव्यू", "फ़ीडबैक", "राय"],
    links: [L.projects],
  },
  {
    id: "coaching-example",
    topic: "work",
    q: "Have you built sites for coaching institutes?",
    qHi: "क्या आपने कोचिंग संस्थानों के लिए साइट बनाई है?",
    a: "Yes, two are live: Equity Classes in Ranchi (CA & CS coaching, 3D site, ₹8,000) and Digishiksha in Raigarh (computer institute with online certificate verification, ₹5,000).",
    aHi: "हां, दो लाइव हैं: रांची का इक्विटी क्लासेज़ (CA और CS कोचिंग, 3D साइट, ₹8,000) और रायगढ़ का डिजिशिक्षा (ऑनलाइन सर्टिफ़िकेट वेरिफ़िकेशन वाला कंप्यूटर संस्थान, ₹5,000)।",
    keywords: ["coaching", "institute", "tuition", "classes", "education", "school", "certificate verification", "कोचिंग", "संस्थान", "ट्यूशन", "सर्टिफ़िकेट"],
    links: [
      { label: "Equity Classes", labelHi: "इक्विटी क्लासेज़", href: "/projects/equity-classes" },
      { label: "Digishiksha", labelHi: "डिजिशिक्षा", href: "/projects/digishiksha" },
    ],
  },
  {
    id: "realestate-example",
    topic: "work",
    q: "Show me a real estate website you built",
    qHi: "आपकी बनाई कोई रियल एस्टेट वेबसाइट दिखाइए",
    a: "SS Holdings in Visakhapatnam: a 3D site where buyers glide through a flat on scroll, then browse completed and ongoing projects. 3D 1-Year Plan, ₹10,000.",
    aHi: "विशाखापत्तनम का SS होल्डिंग्स: एक 3D साइट जिसमें खरीदार स्क्रॉल करते हुए फ्लैट में घूमते हैं, फिर पूरे और चल रहे प्रोजेक्ट देखते हैं। 3D 1-साल प्लान, ₹10,000।",
    keywords: ["real estate example", "builder site", "ss holdings", "3d example", "property website example"],
    links: [{ label: "SS Holdings project", labelHi: "SS होल्डिंग्स प्रोजेक्ट", href: "/projects/ss-holdings" }],
  },
  {
    id: "artist-example",
    topic: "work",
    q: "Have you built a site for a singer?",
    qHi: "क्या आपने किसी गायक के लिए साइट बनाई है?",
    a: "Yes. Sunidhi Live, for singer Sunidhi Choudhary and her band in Ranchi: a 3D booking site with reels, a journey timeline and a 3-step booking form. We manage it and post new shows within hours (₹20,000).",
    aHi: "हां। रांची की गायिका सुनिधि चौधरी और उनके बैंड के लिए सुनिधि लाइव: रील्स, सफ़र की टाइमलाइन और 3-स्टेप बुकिंग फॉर्म वाली 3D बुकिंग साइट। हम इसे मैनेज करते हैं और नए शो कुछ घंटों में डालते हैं (₹20,000)।",
    keywords: ["singer example", "sunidhi", "band example", "artist example", "music website"],
    links: [{ label: "Sunidhi Live project", labelHi: "सुनिधि लाइव प्रोजेक्ट", href: "/projects/sunidhi-live" }],
  },
];

/** Starter chips shown before the visitor types anything. */
export const STARTERS = ["price-overview", "what-services", "timeline", "past-work", "payment-terms", "contact"];

export function fallbackWhatsApp(question: string) {
  return wa(`Hi Shreesam, I have a question: ${question}`);
}
