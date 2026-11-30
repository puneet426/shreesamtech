import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Refund & Cancellation Policy", description: `Refund and cancellation terms for ${site.legalName} projects and plans.` };

export default function RefundPage() {
  return (
    <LegalPage title="Refund & Cancellation Policy" intro="Custom work is made for you and cannot be resold, so refunds depend on how far the project has gone. Here is exactly how it works.">
      <h2>1. Cancelling a project</h2>
      <ul>
        <li><strong>Before work starts</strong> (no design shared yet): we refund the advance in full, minus any payment gateway charges.</li>
        <li><strong>After design has started</strong>: we keep the amount covering work already done and refund the rest of what you paid, if any.</li>
        <li><strong>After the site is delivered or live</strong>: the project fee is not refundable.</li>
      </ul>

      <h2>2. Hosting and maintenance</h2>
      <ul>
        <li>Monthly maintenance can be cancelled with 15 days&apos; notice. The current month is not refunded.</li>
        <li>1-year plans can be cancelled, but the build fee and the months already used are not refundable. Unused full months of maintenance are refunded at the monthly rate.</li>
      </ul>

      <h2>3. Third-party costs</h2>
      <p>Domain names, paid plugins, stock media, and API or SMS charges paid to third parties on your behalf cannot be refunded.</p>

      <h2>4. If we cannot deliver</h2>
      <p>If we cancel a project for reasons on our side, we refund everything you paid for work not delivered.</p>

      <h2>5. How refunds are paid</h2>
      <p>Approved refunds go back to your original payment method, or by bank transfer, within 7 to 10 working days of approval.</p>

      <h2>6. How to request</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp {site.phone} with your name, invoice number and the reason.
        We reply within 3 working days.
      </p>
    </LegalPage>
  );
}
