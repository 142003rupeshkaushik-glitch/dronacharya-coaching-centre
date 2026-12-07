import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courses } from "@/lib/courses";
import { btn, cx, size } from "@/lib/ui";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseExplorer } from "@/components/courses/CourseExplorer";

export function CoursesSection() {
  return (
    <section id="courses" className="logo-watermark wm-top section-y bg-white" aria-labelledby="courses-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Course Directory"
          title={<span id="courses-title">Find the Right Course for Your Goal</span>}
          description={`${courses.length} programmes across government exams, school tuition, JEE & NEET, school entrance and nursing — choose a category to explore.`}
        />
        <div className="mt-10">
          <CourseExplorer initial="government" limit={8} />
        </div>
        <div className="mt-12 text-center">
          <Link href="/courses" className={cx(btn.secondary, size.md)}>
            VIEW COMPLETE COURSE DIRECTORY <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
