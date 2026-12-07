import type { Metadata } from "next";
import { CalendarCheck2, Compass, HeartHandshake, Target } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Methodology } from "@/components/sections/Methodology";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";

export const metadata: Metadata = pageMetadata({
  title: "About Us – Coaching Institute in Bahadurgarh Since 2006",
  description:
    "Learn about Dronacharya Coaching Center, a Bahadurgarh coaching institute established in 2006 with subject-wise teachers, daily problem-solving classes, Saturday quizzes and a scholarship program.",
  path: "/about",
});

const values = [
  { icon: Target, title: "Our Mission", text: "To help every student prepare with clarity, discipline and confidence for the examination or class they are working towards." },
  { icon: Compass, title: "Our Approach", text: "Concept-based teaching by separate subject teachers, reinforced with daily problem solving, doubt-clearing and weekly quizzes." },
  { icon: HeartHandshake, title: "Our Promise", text: "A supportive learning environment where students are encouraged, guided and recognised for their hard work." },
  { icon: CalendarCheck2, title: "Our Journey", text: "Since 2006, our institute has been part of Bahadurgarh’s learning community on Railway Road, under the metro line." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Guiding Bahadurgarh&apos;s students <span className="text-gradient-brand">since 2006</span></>}
        description="Dronacharya Coaching Center is a coaching institute dedicated to competitive examination preparation, school academics and entrance examinations — led by our academic team and management with one goal: your success."
        crumbs={[{ name: "About Us", path: "/about" }]}
      >
        <EnquiryButton size="lg">ENQUIRE FOR ADMISSION</EnquiryButton>
      </PageHero>
      <AboutSection showCta={false} />
      <section className="section-y bg-white" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading eyebrow="What Guides Us" title={<span id="values-title">Mission, Approach &amp; Promise</span>} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl bg-soft p-6 ring-1 ring-line">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white"><v.icon className="size-6" aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-2xl rounded-2xl bg-accent-light p-4 text-center text-sm text-brand-dark ring-1 ring-accent/30">
            <strong>A note on our motto:</strong> “100% Success” expresses our commitment and the effort we expect from ourselves and our
            students. It is a motivational slogan, not a guarantee of examination results.
          </p>
        </div>
      </section>
      <WhyChooseUs />
      <Methodology />
      <CtaBand />
    </>
  );
}
