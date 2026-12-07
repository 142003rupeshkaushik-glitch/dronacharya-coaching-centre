import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms and conditions for using the Dronacharya Coaching Center website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" path="/terms" updated="December 2026">
      <p>By using this website you agree to the following terms. If you do not agree, please do not use the website.</p>
      <h2>1. Website information</h2>
      <p>
        Information on this website is provided for general guidance about {siteConfig.name} and its courses. Course availability,
        fees, batch timings, duration and scholarship details are confirmed directly by the institute and may change. Please contact the
        institute for current details before making any decision.
      </p>
      <h2>2. Our motto</h2>
      <p>
        “100% SUCCESS” is the institute’s motivational motto. It reflects our commitment and the effort we encourage, and is{" "}
        <strong>not</strong> a guarantee of selection or examination results. Results depend on each student’s preparation and the
        examination process.
      </p>
      <h2>3. Enquiries</h2>
      <p>
        Submitting the enquiry form prepares a WhatsApp message which you choose to send. Sending an enquiry does not confirm admission.
        Admission is subject to the institute’s process.
      </p>
      <h2>4. Student achievements and reviews</h2>
      <p>
        Achievements and review excerpts are shared as reported by students. Achiever names and photographs are published only with
        permission.
      </p>
      <h2>5. Intellectual property</h2>
      <p>
        The Dronacharya name, logo and website content belong to {siteConfig.name}. They may not be copied or reused without permission.
      </p>
      <h2>6. External links</h2>
      <p>This website links to third-party services such as WhatsApp and Google Maps. We are not responsible for their content or policies.</p>
      <h2>7. Contact</h2>
      <p>
        Questions about these terms? Call or WhatsApp <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a> or visit us
        at {siteConfig.address.full}.
      </p>
    </LegalPage>
  );
}
