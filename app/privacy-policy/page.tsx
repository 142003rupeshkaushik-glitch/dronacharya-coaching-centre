import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Dronacharya Coaching Center handles the information you share through our website enquiry form and WhatsApp.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" updated="December 2026">
      <p>
        This Privacy Policy explains how {siteConfig.name} (“we”, “us”, “the institute”) handles information you share when you use this
        website. We respect your privacy and collect only what is needed to respond to your enquiry.
      </p>
      <h2>1. Information you provide</h2>
      <p>When you fill in the admission enquiry form, you may provide:</p>
      <ul>
        <li>Student name and father’s / guardian’s name</li>
        <li>Mobile number, WhatsApp number and (optionally) email address</li>
        <li>Course of interest, class / examination, current qualification and preferred contact time</li>
        <li>Any message you choose to include</li>
      </ul>
      <h2>2. How the enquiry form works</h2>
      <p>
        Our enquiry form does <strong>not</strong> store your details on a website server or database. When you submit the form, your
        browser formats the details into a message and opens WhatsApp (or WhatsApp Web). The message is sent to the institute only when{" "}
        <strong>you</strong> press Send in WhatsApp. Messages sent through WhatsApp are also subject to WhatsApp’s own privacy policy.
      </p>
      <h2>3. How we use your information</h2>
      <ul>
        <li>To respond to your admission or course enquiry</li>
        <li>To contact you by phone or WhatsApp about the courses and admission process you asked about</li>
        <li>To share institute updates if you join the Dronacharya WhatsApp group</li>
      </ul>
      <p>We do not sell or rent your personal information to anyone.</p>
      <h2>4. Third-party services</h2>
      <p>
        This website links to or embeds services such as WhatsApp and Google Maps. When you use them, those providers may collect
        information in line with their own policies.
      </p>
      <h2>5. Students under 18</h2>
      <p>If the student is under 18, we encourage a parent or guardian to submit or review the enquiry.</p>
      <h2>6. Your choices</h2>
      <p>
        You can ask us to stop contacting you, or to delete enquiry messages you have sent us, by calling or messaging{" "}
        <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a>.
      </p>
      <h2>7. Contact</h2>
      <p>
        {siteConfig.name}, {siteConfig.address.full}. Phone / WhatsApp: {siteConfig.phone.display}.
      </p>
    </LegalPage>
  );
}
