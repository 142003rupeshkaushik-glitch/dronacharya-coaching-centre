import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { AchieversSection } from "@/components/sections/AchieversSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Results & Achievers",
  description: "Our achievers, our pride. Student achievements and selections from Dronacharya Coaching Center, Bahadurgarh — published only with verification and permission.",
  path: "/results",
});

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results & Achievers"
        title={<>Celebrating our <span className="text-gradient-brand">achievers</span></>}
        description="Every selection is the result of a student’s dedication. We share achiever stories only with verified details and the student’s permission."
        crumbs={[{ name: "Results & Achievers", path: "/results" }]}
      />
      <AchieversSection />
      <Testimonials />
      <CtaBand title="Your success story could be next." text="Start your preparation with dedicated faculty, daily practice and regular quizzes." />
    </>
  );
}
