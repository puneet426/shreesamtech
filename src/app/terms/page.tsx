import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: `Terms for using the ${site.name} website and our services.` };

export default function TermsPage() {
  const a = site.address;
  return (
    <LegalPage title="Terms & Conditions" intro={`These terms apply when you use this website or hire ${site.legalName} for a project. By sending an enquiry or placing an order, you agree to them.`}>
      <h2>1. About us</h2>
      <p>
        This website is run by {site.legalName}, GSTIN {site.gstin}{site.cin ? `, CIN ${site.cin}` : ""}, with its registered
        office at {a.line1}, {a.line2}, {a.state} {a.pin}. &quot;Client&quot; means the person or business that orders a service from us.
      </p>

      <h2>2. Our services</h2>
      <p>
        We design and develop websites (2D and 3D), portfolios, artist booking sites, business websites, and custom software such
        as billing, POS and ERP systems, and we offer hosting and maintenance plans. The exact scope of each project is what is
        written in the quote or proposal we send you. Work outside that scope is quoted separately.
      </p>

      <h2>3. Prices and quotes</h2>
      <ul>
        <li>Prices on this website are in Indian rupees and are starting or package prices. Your written quote is final.</li>
        <li>GST is charged as applicable and shown on the invoice.</li>
        <li>Quotes are valid for 15 days unless they say otherwise.</li>
        <li>Third-party costs such as domain names, paid plugins, stock media, SMS or WhatsApp API charges are billed at actual cost unless your quote includes them.</li>
      </ul>

      <h2>4. Payment</h2>
      <ul>
        <li>The payment schedule, such as an advance and the balance on delivery, is written on your quote. We start work after the advance is received.</li>
        <li>The site goes live, or source files are handed over, after the full amount is paid.</li>
        <li>If an invoice is unpaid for more than 15 days after delivery, we may pause hosting or maintenance until it is cleared.</li>
      </ul>

      <h2>5. Hosting and maintenance plans</h2>
      <ul>
        <li>Monthly plans (for example ₹500/month) are billed in advance and renew each month until cancelled.</li>
        <li>1-year plans cover the build, hosting and maintenance for 12 months from go-live. After that, maintenance continues at the monthly rate unless you cancel.</li>
        <li>Maintenance covers keeping the site online, security updates, and small content changes such as adding a project, updating text or swapping images. New pages, new features and redesigns are quoted separately.</li>
        <li>You can cancel a monthly plan with 15 days&apos; notice. We will help move your site to your own hosting.</li>
      </ul>

      <h2>6. What we need from you</h2>
      <p>
        You agree to give us content (text, photos, logos, prices, project details) and feedback on time. Delays in content or
        feedback move the delivery date. You confirm that you own, or have permission to use, everything you send us, and that it
        does not break any law or anyone else&apos;s rights.
      </p>

      <h2>7. Revisions and approval</h2>
      <p>
        Your quote says how many revision rounds are included. A design or page is treated as approved when you confirm it in
        writing (WhatsApp or email is fine), or when you do not reply within 7 days of us sending it for review.
      </p>

      <h2>8. Ownership</h2>
      <ul>
        <li>Once you have paid in full, you own the final design and the code written specifically for your project.</li>
        <li>Open-source libraries and licensed third-party assets stay under their own licences.</li>
        <li>We may show your project (name, screenshots, price and features) in our portfolio and social media unless you ask us in writing not to.</li>
      </ul>

      <h2>9. Website use</h2>
      <p>
        You may not misuse this website, including by sending spam through our forms, trying to break its security, or copying
        its content or design for commercial use without our permission.
      </p>

      <h2>10. Liability</h2>
      <p>
        We build and maintain sites with reasonable care, but we do not guarantee uninterrupted uptime of third-party hosting, or
        any specific search ranking, sales or bookings. Our total liability for any claim relating to a project is limited to the
        amount you paid us for that project. We are not liable for indirect losses such as lost profit.
      </p>

      <h2>11. Refunds</h2>
      <p>Refunds and cancellations are covered by our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.</p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Any dispute will first be discussed in good faith. If it cannot be settled,
        the courts at {site.jurisdiction} will have exclusive jurisdiction.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.
      </p>
    </LegalPage>
  );
}
