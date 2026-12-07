import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us – Address, Phone & Directions",
  description: "Contact Dronacharya Coaching Center: Corner Building, Metro Pillar 844, Railway Road, Bahadurgarh, Haryana 124507. Call or WhatsApp +91 99963 62780. Mon–Sat 8 AM–7 PM.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={<>We&apos;re here to <span className="text-gradient-brand">guide you</span></>}
        description="Call, WhatsApp, visit or send an enquiry — whichever is easiest for you."
        crumbs={[{ name: "Contact Us", path: "/contact" }]}
      />
      <ContactSection />
      <EnquirySection />
      <FAQSection />
    </>
  );
}
