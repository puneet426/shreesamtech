import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ChatWidget } from "@/components/ChatWidget";
import { CallbackProvider } from "@/components/CallbackModal";
import { themeScript } from "@/components/ThemeToggle";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { LangProvider } from "@/components/LangProvider";
import { fontDeva, fontDisplay, fontMono, fontSans } from "@/lib/fonts";
import { getLang } from "@/lib/i18n-server";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Websites, 3D Sites & Custom Software`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "website development",
    "3D website",
    "real estate website",
    "portfolio website",
    "artist booking website",
    "billing software",
    "ERP",
    "Greater Noida",
    "Ranchi",
    "Gurugram",
  ],
  openGraph: {
    type: "website",
    siteName: site.legalName,
    locale: "en_IN",
    url: "/",
    title: `${site.name} | Websites, 3D Sites & Custom Software`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Websites, 3D Sites & Custom Software`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/logo-mark.png`,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: "IN",
  },
  sameAs: [site.socials.instagram, site.socials.linkedin, site.socials.x],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html
      lang={lang === "hi" ? "hi-IN" : "en-IN"}
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} ${fontDeva.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-dvh bg-bg text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          {lang === "hi" ? "मुख्य सामग्री पर जाएं" : "Skip to content"}
        </a>
        <LangProvider lang={lang}>
          <SmoothScrollProvider>
            <CallbackProvider>
              <Header />
              <main id="main">{children}</main>
              <Footer />
              <ChatWidget />
              <WhatsAppFloat />
            </CallbackProvider>
          </SmoothScrollProvider>
        </LangProvider>
      </body>
    </html>
  );
}
