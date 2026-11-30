// Hindi copy for the service data in services.ts. English stays the source of
// truth: anything missing here falls back to the English text.

import type { Lang } from "./i18n";
import { generalFaqs, type Package, type Service } from "./services";

type ServiceHi = {
  name: string;
  tab: string;
  short: string;
  priceLabel: string;
  heroTitle: string;
  heroText: string;
};

const SERVICE_HI: Record<string, ServiceHi> = {
  "real-estate": {
    name: "रियल एस्टेट वेबसाइट",
    tab: "रियल एस्टेट",
    short: "बिल्डरों और डेवलपर्स के लिए 2D और 3D साइट, वॉकथ्रू और प्रोजेक्ट कैटलॉग के साथ।",
    priceLabel: "₹4,000 से शुरू",
    heroTitle: "ऐसी वेबसाइट जो साइट विज़िट से पहले फ्लैट बेच दे",
    heroText:
      "बिल्डरों और डेवलपर्स को ऐसी साइट मिलती है जो हर प्रोजेक्ट को BHK साइज़, स्टेटस और लोकेशन के साथ दिखाती है। साफ़ 2D साइट चुनें, या 3D वॉकथ्रू जिसमें खरीदार स्क्रॉल करते हुए कमरों में घूम सकें।",
  },
  "artist-booking": {
    name: "आर्टिस्ट और बैंड बुकिंग साइट",
    tab: "आर्टिस्ट और बैंड",
    short: "गायकों और बैंड्स के लिए लैंडिंग साइट, जहां आयोजक आपको फेस्ट और इवेंट के लिए बुक कर सकें।",
    priceLabel: "₹10,000 से ₹20,000",
    heroTitle: "फेस्ट, शादियों और कॉर्पोरेट नाइट्स के लिए बुक हों",
    heroText:
      "एक ही मकसद वाली साइट: आयोजक आपकी लाइव एनर्जी देखें और बुकिंग रिक्वेस्ट भेजें। रील्स, पुराने शो, फॉर्मेट, टेक राइडर और एक बुकिंग फॉर्म जो सीधे आपके WhatsApp पर आता है।",
  },
  portfolio: {
    name: "पोर्टफोलियो वेबसाइट",
    tab: "पोर्टफोलियो",
    short: "छात्रों और नौकरीपेशा लोगों के लिए पर्सनल साइट, जिसे रिक्रूटर सच में पढ़ते हैं।",
    priceLabel: "₹3,000",
    heroTitle: "ऐसा पोर्टफोलियो जो आपको इंटरव्यू तक पहुंचाए",
    heroText:
      "आपके प्रोजेक्ट, अनुभव और स्किल्स एक तेज़ पेज पर, CV डाउनलोड और GitHub व LinkedIn लिंक के साथ। कॉलेज में हों या दस साल का अनुभव हो, कीमत एक ही है।",
  },
  "business-websites": {
    name: "बिज़नेस और स्टार्टअप वेबसाइट",
    tab: "बिज़नेस और स्टार्टअप",
    short: "कोचिंग संस्थानों, दुकानों, क्लीनिक और स्टार्टअप्स के लिए साइट जो पूछताछ लाती है।",
    priceLabel: "₹5,000 से शुरू",
    heroTitle: "अपने लोकल बिज़नेस को वो पहला नतीजा बनाएं जिस पर लोग भरोसा करें",
    heroText:
      "कोचिंग संस्थान, ट्रेनिंग सेंटर, दुकानें और स्टार्टअप्स को ऐसी साइट मिलती है जो ग्राहकों के आम सवालों का जवाब देती है, फिर उन्हें पहले से लिखे सवाल के साथ WhatsApp पर भेजती है।",
  },
  "erp-billing": {
    name: "ERP, SaaS और बिलिंग सॉफ्टवेयर",
    tab: "ERP और बिलिंग",
    short: "GST-रेडी बिलिंग, POS और कस्टम ERP, जो आपके बिज़नेस के तरीके के हिसाब से बने।",
    priceLabel: "कस्टम कोटेशन",
    heroTitle: "सॉफ्टवेयर जो आपके काउंटर के हिसाब से बने, किसी टेम्पलेट के हिसाब से नहीं",
    heroText:
      "दुकानों और मेडिकल स्टोर्स के लिए बिलिंग और POS, और स्टॉक, स्टाफ़ व ब्रांच वाले बिज़नेस के लिए कस्टम ERP। हम इसे आपके काम के तरीके के हिसाब से बनाते हैं और डेटा आपका रहता है।",
  },
};

const PACKAGE_HI: Record<string, { name: string; description?: string; badge?: string; priceNote?: string }> = {
  "2D Website": { name: "2D वेबसाइट", description: "डिज़ाइन और डेवलपमेंट। होस्टिंग आप अपने सर्वर पर करें।" },
  "2D + Hosting": { name: "2D + होस्टिंग", description: "हम बनाते हैं, डिप्लॉय करते हैं और चालू रखते हैं।", priceNote: "+ ₹500/महीना मेंटेनेंस" },
  "2D 1-Year Plan": { name: "2D 1-साल प्लान", description: "बिल्ड, होस्टिंग और 12 महीने का मेंटेनेंस एक ही पेमेंट में।", badge: "सबसे फ़ायदेमंद", priceNote: "पहले साल के लिए, सब शामिल" },
  "3D Website": { name: "3D वेबसाइट", description: "इंटरैक्टिव 3D हीरो, होस्टिंग और डिप्लॉयमेंट शामिल।", priceNote: "+ ₹500/महीना मेंटेनेंस" },
  "3D 1-Year Plan": { name: "3D 1-साल प्लान", description: "पूरी 3D साइट और 12 महीने का मेंटेनेंस एक ही पेमेंट में।", badge: "सबसे ज़्यादा चुना गया", priceNote: "पहले साल के लिए, सब शामिल" },
  "Booking Website": { name: "बुकिंग वेबसाइट", description: "आपको बुक करने से पहले आयोजक को जो कुछ देखना है, सब एक जगह।" },
  "Managed Artist Website": { name: "मैनेज्ड आर्टिस्ट वेबसाइट", description: "साइट हम चलाते हैं और हर नया शो कुछ ही घंटों में पोस्ट करते हैं।", badge: "पूरी तरह मैनेज्ड" },
  "Student Portfolio": { name: "स्टूडेंट पोर्टफोलियो", description: "इंटर्नशिप और प्लेसमेंट के लिए अप्लाई करने वाले फ्रेशर्स और छात्रों के लिए।" },
  "Professional Portfolio": { name: "प्रोफेशनल पोर्टफोलियो", description: "नौकरीपेशा, फ्रीलांसर और कंसल्टेंट्स के लिए।" },
  "2D Business Website": { name: "2D बिज़नेस वेबसाइट", description: "पहले महीने की होस्टिंग शामिल।", priceNote: "+ ₹2,000/साल मेंटेनेंस" },
  "3D Business Website": { name: "3D बिज़नेस वेबसाइट", description: "3D एलिमेंट्स और एनिमेटेड सेक्शन के साथ कस्टम ब्रांड UI।", badge: "सबसे अलग दिखें" },
  "Custom Billing & POS Software": { name: "कस्टम बिलिंग और POS सॉफ्टवेयर" },
  "Custom ERP Systems (any sector)": { name: "कस्टम ERP सिस्टम (किसी भी सेक्टर के लिए)" },
};

const FAQ_HI: Record<string, { q: string; a: string }> = {
  "Is Shreesam a registered company?": {
    q: "क्या श्रीसम एक रजिस्टर्ड कंपनी है?",
    a: "हां। हम GSTIN 09AFNFS2720M1ZH वाली रजिस्टर्ड कंपनी हैं, और हर प्रोजेक्ट के साथ सही GST इनवॉइस मिलता है।",
  },
  "How do payments work?": {
    q: "पेमेंट कैसे होता है?",
    a: "पहले आपको लिखित कोटेशन मिलता है। पेमेंट की शर्तें, आमतौर पर एडवांस और डिलीवरी पर बाकी रकम, काम शुरू करने से पहले कोटेशन पर लिखी होती हैं।",
  },
  "Do I get the source code?": {
    q: "क्या मुझे सोर्स कोड मिलेगा?",
    a: "हां। पूरा पेमेंट होने के बाद कोड और डिज़ाइन फ़ाइलें आपकी हैं।",
  },
  "Do you work outside Greater Noida?": {
    q: "क्या आप ग्रेटर नोएडा के बाहर भी काम करते हैं?",
    a: "हां। रांची और गुरुग्राम में हमारी टीम है, और हम पूरे भारत में कॉल और WhatsApp के ज़रिए क्लाइंट्स के साथ काम करते हैं।",
  },
  "How do I reach you fastest?": {
    q: "आपसे सबसे जल्दी कैसे संपर्क करूं?",
    a: "+91 78190 17084 पर WhatsApp करें, या पूछताछ फॉर्म भरें। दोनों सीधे हमारी टीम तक पहुंचते हैं।",
  },
};

const shortName = (s: Service) => s.name.replace(" Websites", "").replace(" Sites", "");

/** Service text in the chosen language. */
export function svc(s: Service, lang: Lang) {
  const hi = lang === "hi" ? SERVICE_HI[s.slug] : undefined;
  return {
    name: hi?.name ?? s.name,
    tab: hi?.tab ?? shortName(s),
    short: hi?.short ?? s.short,
    priceLabel: hi?.priceLabel ?? s.priceLabel,
    heroTitle: hi?.heroTitle ?? s.heroTitle,
    heroText: hi?.heroText ?? s.heroText,
  };
}

/** Package or offering name, description and badge in the chosen language. */
export function pkg(p: Pick<Package, "name"> & Partial<Package>, lang: Lang) {
  const hi = lang === "hi" ? PACKAGE_HI[p.name] : undefined;
  return {
    name: hi?.name ?? p.name,
    description: hi?.description ?? p.description,
    badge: hi?.badge ?? p.badge,
    priceNote: hi?.priceNote ?? p.priceNote,
    pricePrefix: lang === "hi" && p.pricePrefix === "From" ? "शुरुआत" : p.pricePrefix,
  };
}

export function faqs(lang: Lang) {
  return lang === "hi" ? generalFaqs.map((f) => FAQ_HI[f.q] ?? f) : generalFaqs;
}
