import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Methodology } from "@/components/sections/Methodology";
import { AchieversSection } from "@/components/sections/AchieversSection";
import { ScholarshipSection } from "@/components/sections/ScholarshipSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { GallerySection } from "@/components/sections/GallerySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Dronacharya Coaching Center Bahadurgarh – SSC, CET, Banking, JEE, NEET Coaching Since 2006",
    description:
      "Dronacharya Coaching Center, Railway Road, Bahadurgarh — coaching since 2006 for SSC, HSSC, Haryana CET, DSSSB, Banking, Railway, Police, Defence, IIT-JEE, NEET, school entrance, nursing and Classes 6–12 tuition. Enquire on WhatsApp.",
    path: "/",
  }),
  title: { absolute: "Dronacharya Coaching Center Bahadurgarh | SSC, CET, Banking, JEE, NEET Coaching Since 2006" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutSection />
      <CoursesSection />
      <WhyChooseUs />
      <Methodology />
      <AchieversSection />
      <ScholarshipSection />
      <Testimonials />
      <GallerySection />
      <FAQSection />
      <EnquirySection />
      <ContactSection />
    </>
  );
}
