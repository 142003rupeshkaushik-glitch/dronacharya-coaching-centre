import type { Metadata } from "next";
import { categories, courses, groupAnchor, groupsInCategory } from "@/lib/courses";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CourseCard } from "@/components/courses/CourseCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";

export const metadata: Metadata = pageMetadata({
  title: "Courses – SSC, HSSC, CET, Banking, Railway, Police, JEE, NEET & Tuition",
  description:
    "Explore all courses at Dronacharya Coaching Center, Bahadurgarh: SSC CGL/CHSL, HSSC, Haryana CET, DSSSB, Banking, Railway, Delhi & Haryana Police, KVS, CTET, HTET, HCS, Defence, IIT-JEE, NEET, school entrance, nursing and Classes 6–12 tuition.",
  path: "/courses",
  keywords: ["SSC coaching Bahadurgarh", "Haryana CET coaching", "banking coaching", "JEE coaching", "NEET coaching", "tuition classes Bahadurgarh"],
});

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Course Directory"
        title={<>Courses for every <span className="text-gradient-brand">goal</span></>}
        description={`${courses.length} programmes across five categories. Choose a course to see who it suits and how we teach — then send an enquiry in seconds.`}
        crumbs={[{ name: "Courses", path: "/courses" }]}
      >
        <EnquiryButton size="lg">NOT SURE? GET GUIDANCE</EnquiryButton>
      </PageHero>

      <nav aria-label="Course categories" className="sticky top-[68px] z-20 border-y border-line bg-white/95 backdrop-blur sm:top-[76px]">
        <div className="container-x">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="flex items-center gap-2 whitespace-nowrap rounded-full bg-soft px-4 py-2 text-[13.5px] font-semibold text-ink ring-1 ring-line transition hover:bg-accent-light hover:text-brand">
                  <span className="grid size-5 place-items-center rounded-full bg-brand-red text-[10px] font-bold text-white">{c.letter}</span>
                  {c.shortLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {categories.map((cat, ci) => (
        <section
          key={cat.id}
          id={cat.id}
          aria-labelledby={`${cat.id}-title`}
          className={`logo-watermark ${ci % 2 ? "wm-left bg-soft" : "wm-right bg-white"} scroll-mt-36 py-14 sm:py-20`}
        >
          <div className="container-x">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">Category {cat.letter}</p>
                <h2 id={`${cat.id}-title`} className="mt-2 text-2xl font-extrabold sm:text-3xl">{cat.label}</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{cat.description}</p>
              </div>
            </div>
            {groupsInCategory(cat.id).map(({ group, items }) => (
              <div key={group} id={groupAnchor(group)} className="mt-10 scroll-mt-40">
                {groupsInCategory(cat.id).length > 1 && (
                  <h3 className="mb-4 flex items-center gap-3 font-heading text-sm font-bold uppercase tracking-[0.14em] text-brand-dark">
                    <span className="h-0.5 w-6 rounded-full bg-accent" aria-hidden="true" /> {group}
                  </h3>
                )}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((c) => (
                    <CourseCard key={c.slug} course={c} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="bg-white pt-10 text-center">
        <p className="container-x text-sm text-muted">
          Fees, batch timings and course duration are shared directly by the institute. Please enquire for current details.
        </p>
      </section>
      <CtaBand title="Not sure which course is right for you?" text="Tell us your class, qualification and goal — our team will help you choose the right preparation path." />
    </>
  );
}
