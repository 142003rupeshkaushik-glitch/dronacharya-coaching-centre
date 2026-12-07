import { faqs } from "@/lib/content";
import { faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQList } from "./FAQ";

export function FAQSection() {
  return (
    <section id="faq" className="section-y bg-soft" aria-labelledby="faq-title">
      <div className="container-x">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Frequently Asked Questions</span>} description="Quick answers to common questions from students and parents." />
        <FAQList />
        <JsonLd data={faqJsonLd(faqs)} />
      </div>
    </section>
  );
}
