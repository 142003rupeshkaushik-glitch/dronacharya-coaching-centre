import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ScholarshipSection } from "@/components/sections/ScholarshipSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQList } from "@/components/sections/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";

export const metadata: Metadata = pageMetadata({
  title: "Scholarship Program – Success Is Awarded Here",
  description: "The Dronacharya Coaching Center Scholarship Program recognises student dedication and hard work. Enquire about current scholarship opportunities and eligibility.",
  path: "/scholarships",
});

const scholarshipFaqs = [
  { q: "Who can apply for the scholarship?", a: "Eligibility is decided by the institute and may vary. Please send a scholarship enquiry or call us for current eligibility details." },
  { q: "What kind of recognition is given?", a: "Our Scholarship Program recognises dedicated students. Past recognitions shown in our promotional material have included prizes such as bicycles. Current rewards are shared by the institute." },
  { q: "How do I enquire?", a: "Use the Scholarship Enquiry button on this page — it prepares a WhatsApp message with your details for you to send. You can also call +91 99963 62780." },
];

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Scholarships"
        title={<>Success is <span className="text-gradient-brand">awarded</span> here</>}
        description="We believe hard work deserves recognition. Our Scholarship Program encourages dedication and celebrates students who give their best."
        crumbs={[{ name: "Scholarships", path: "/scholarships" }]}
      >
        <EnquiryButton course="Scholarship Programme" size="lg">SCHOLARSHIP ENQUIRY</EnquiryButton>
      </PageHero>
      <ScholarshipSection />
      <section className="section-y bg-soft" aria-labelledby="sfaq">
        <div className="container-x">
          <SectionHeading eyebrow="Scholarship FAQ" title={<span id="sfaq">Questions about scholarships</span>} />
          <FAQList items={scholarshipFaqs} />
        </div>
      </section>
      <CtaBand title="Ask about scholarship eligibility" text="Our team will explain current scholarship opportunities and how to participate." course="Scholarship Programme" />
    </>
  );
}
