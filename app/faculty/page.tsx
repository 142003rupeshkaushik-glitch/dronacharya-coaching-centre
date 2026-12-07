import type { Metadata } from "next";
import Image from "next/image";
import { BookMarked, UserRound } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { faculty, subjectAreas } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Methodology } from "@/components/sections/Methodology";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Our Academic Team – Faculty",
  description: "Meet the academic team of Dronacharya Coaching Center, Bahadurgarh — separate subject teachers, daily problem-solving classes and doubt-clearing support.",
  path: "/faculty",
});

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title={<>Our <span className="text-gradient-brand">Academic Team</span></>}
        description="Subject-wise teaching by dedicated teachers — so every subject gets the focus and expertise it deserves."
        crumbs={[{ name: "Faculty", path: "/faculty" }]}
      />

      <section className="logo-watermark wm-left section-y bg-white" aria-labelledby="approach-title">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading align="left" eyebrow="Subject-wise teaching" title={<span id="approach-title">Separate teachers for different subjects</span>} />
            <p className="mt-5 text-[17px] leading-relaxed text-muted">
              At Dronacharya, each subject is taught by a teacher who focuses on that subject. This allows deeper explanations, targeted
              practice and better doubt-clearing. Our academic team works together on daily problem-solving classes and Saturday quiz
              competitions so students see steady improvement.
            </p>
          </div>
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-brand-dark">Subject areas across our courses</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {subjectAreas.map((s) => (
                <li key={s} className="flex items-center gap-2 rounded-full bg-soft px-4 py-2 text-[14px] font-medium text-ink ring-1 ring-line">
                  <BookMarked className="size-4 text-brand-red" aria-hidden="true" /> {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y bg-soft" aria-labelledby="team-title">
        <div className="container-x">
          <SectionHeading eyebrow="Faculty Profiles" title={<span id="team-title">Meet our teachers</span>} />
          {faculty.length > 0 ? (
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {faculty.map((f) => (
                <Reveal as="li" key={f.name}>
                  <article className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-line">
                    <div className="relative aspect-[4/5] bg-accent-light">
                      {f.photo ? <Image src={f.photo} alt={`${f.name}, ${f.subject} teacher`} fill sizes="25vw" className="object-cover" /> : <UserRound className="absolute inset-0 m-auto size-20 text-brand/30" aria-hidden="true" />}
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold">{f.name}</h3>
                      <p className="text-sm font-semibold text-brand">{f.subject}</p>
                      {f.qualifications && <p className="mt-2 text-sm text-muted">{f.qualifications}</p>}
                      {f.experience && <p className="text-sm text-muted">{f.experience}</p>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </ul>
          ) : (
            <>
              <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Faculty profiles awaiting institute content">
                {["Mathematics & Reasoning", "English & General Studies", "Science", "School Tuition"].map((s) => (
                  <li key={s} className="overflow-hidden rounded-3xl border-2 border-dashed border-brand/20 bg-white">
                    <div className="grid aspect-[4/5] place-items-center bg-gradient-to-b from-accent-light/60 to-white">
                      <UserRound className="size-16 text-brand/25" aria-hidden="true" />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink">{s}</p>
                      <p className="mt-1 font-heading text-base font-bold text-ink/60">Profile coming soon</p>
                      <p className="mt-1 text-sm text-muted">Photo, name, qualifications and experience will appear here once shared by the institute.</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
      <Methodology />
      <CtaBand title="Learn from a dedicated academic team" text="Visit the institute or send an enquiry to know more about our classes." />
    </>
  );
}
