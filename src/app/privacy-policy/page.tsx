import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: `How ${site.legalName} collects, uses and protects your personal data.` };

export default function PrivacyPage() {
  const a = site.address;
  return (
    <LegalPage title="Privacy Policy" intro={`This policy explains what personal data ${site.legalName} collects through ${site.url.replace("https://", "")}, why we collect it, and the choices you have.`}>
      <h2>1. Who we are</h2>
      <p>
        {site.legalName} (&quot;Shreesam&quot;, &quot;we&quot;, &quot;us&quot;) is a company registered in India with GSTIN {site.gstin}
        {site.cin ? ` and CIN ${site.cin}` : ""}. Our registered office is at {a.line1}, {a.line2}, {a.state} {a.pin}, {a.country}.
        We are the data fiduciary for the personal data described here, under the Digital Personal Data Protection Act, 2023, the
        Information Technology Act, 2000 and the rules made under them.
      </p>

      <h2>2. What we collect</h2>
      <ul>
        <li><strong>Details you give us</strong> in our enquiry, callback or booking forms: name, mobile number, email address (optional), city, event date, the service and package you are interested in, and your message.</li>
        <li><strong>Messages</strong> you send us on WhatsApp, phone or email.</li>
        <li><strong>Technical data</strong>: a one-way hashed version of your IP address (used only to stop spam), and the standard logs our hosting provider keeps, such as browser type and pages requested.</li>
        <li><strong>Project material</strong> you share with us as a client, such as photos, text, logos and login access to your domain or hosting.</li>
      </ul>
      <p>We do not collect card numbers, bank details or government ID numbers through this website.</p>

      <h2>3. Why we use it</h2>
      <ul>
        <li>To reply to your enquiry, call you back, send a quote and deliver the work you order.</li>
        <li>To issue invoices and meet our tax and accounting obligations.</li>
        <li>To keep the website secure and block spam and abuse.</li>
      </ul>
      <p>We use your data on the basis of your consent when you submit a form, and to perform a contract with you once you become a client. We do not sell your personal data, and we do not use it for advertising profiles.</p>

      <h2>4. Cookies and storage</h2>
      <p>
        The public website does not use advertising or tracking cookies. Your browser stores your light or dark theme choice
        in local storage on your own device. If you switch the site to Hindi, a small <code>lang</code> cookie remembers that choice. Our admin area uses one strictly necessary, secure session cookie for staff login.
      </p>

      <h2>5. Who we share it with</h2>
      <ul>
        <li><strong>Service providers</strong> that run our website and database (for example our hosting and database providers), who process data only on our instructions.</li>
        <li><strong>WhatsApp (Meta)</strong>, if you choose to send your enquiry to us on WhatsApp. WhatsApp&apos;s own privacy policy applies to that message.</li>
        <li><strong>Authorities</strong>, when Indian law requires it.</li>
      </ul>
      <p>Some providers may store data on servers outside India. Where they do, we choose providers with recognised security practices.</p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep enquiries that do not become projects for up to 24 months, then delete them. For clients, we keep invoices and
        project records for as long as tax and company law require, usually 8 years.
      </p>

      <h2>7. Security</h2>
      <p>
        We use HTTPS across the site, restrict admin access with a password and signed session, rate-limit our forms, and store
        only a hashed form of IP addresses. No method of transmission over the internet is completely secure, but we take
        reasonable steps under the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal
        Data or Information) Rules, 2011.
      </p>

      <h2>8. Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>tell you what personal data we hold about you;</li>
        <li>correct or update it;</li>
        <li>delete it, where we are not required by law to keep it;</li>
        <li>withdraw your consent to further contact.</li>
      </ul>
      <p>Write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within 30 days.</p>

      <h2>9. Children</h2>
      <p>This website is meant for adults and businesses. If you are under 18, please ask a parent or guardian to contact us for you.</p>

      <h2>10. Grievance Officer</h2>
      <p>
        If you have a complaint about how we handle your data, contact our Grievance Officer:<br />
        <strong>{site.grievanceOfficer.name}</strong><br />
        Email: <a href={`mailto:${site.grievanceOfficer.email}`}>{site.grievanceOfficer.email}</a><br />
        Phone: {site.grievanceOfficer.phone}<br />
        Address: {a.line1}, {a.line2}, {a.state} {a.pin}
      </p>

      <h2>11. Changes</h2>
      <p>We may update this policy. The date at the top shows when it last changed. Significant changes will be shown on this page.</p>
    </LegalPage>
  );
}
