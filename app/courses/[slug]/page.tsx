import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Info, Layers, Phone, Users } from "lucide-react";
import { courses, getCategory, getCourse, teachingApproach } from "@/lib/courses";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";
import { btn, cx, size } from "@/lib/ui";
import { courseWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/sections/PageHero";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { CourseCard } from "@/components/courses/CourseCard";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { courseIcons, WhatsAppIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) return {};
  return pageMetadata({
    title: `${c.name} Coaching in Bahadurgarh`,
    description: `${c.short} ${c.overview.split(". ")[0]}. Enquire at Dronacharya Coaching Center, Railway Road, Bahadurgarh.`.slice(0, 300),
    path: `/courses/${c.slug}`,
    keywords: c.keywords,
  });
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const cat = getCategory(course.category);
  const Icon = courseIcons[course.icon];
  const related = courses.filter((c) => c.category === course.category && c.slug !== course.slug).slice(0, 4);
  const verify = course.status === "verify";

  return (
    <>
      <PageHero
        eyebrow={cat.label}
        title={<>{course.name} <span className="text-gradient-brand">Coaching</span></>}
        description={course.short}
        crumbs={[
          { name: "Courses", path: "/courses" },
          { name: course.name, path: `/courses/${course.slug}` },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <EnquiryButton course={course.name} size="lg">ENQUIRE ABOUT THIS COURSE</EnquiryButton>
          <a href={whatsappUrl(courseWhatsappMessage(course.name))} target="_blank" rel="noopener noreferrer" className={cx(btn.whatsapp, size.lg)}>
            <WhatsAppIcon className="size-5" /> ASK ON WHATSAPP
          </a>
        </div>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {verify && (
              <div className="mb-8 flex gap-3 rounded-2xl bg-accent-light p-5 ring-1 ring-accent/40">
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />
                <p className="text-[15px] text-brand-dark">
                  <strong>Availability to be confirmed.</strong> This course appears in our institute material, but a current batch has not
                  been confirmed. Please enquire and our team will let you know.
                </p>
              </div>
            )}
            <h2 className="text-2xl font-extrabold sm:text-3xl">Course overview</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">{course.overview}</p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl bg-soft p-6 ring-1 ring-line">
                <Users className="size-6 text-brand-red" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">Who it&apos;s for</h3>
                <ul className="mt-3 space-y-2 text-[15px] text-muted">
                  {course.audience.map((a) => (
                    <li key={a} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-red" aria-hidden="true" />{a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-soft p-6 ring-1 ring-line">
                <Layers className="size-6 text-brand-red" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">Category</h3>
                <p className="mt-3 text-[15px] font-semibold text-ink">{cat.label}</p>
                <p className="mt-1 text-[14.5px] text-muted">Group: {course.group}</p>
                <Link href={`/courses#${cat.id}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                  See all {cat.shortLabel} courses <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <h2 className="mt-12 text-2xl font-extrabold sm:text-3xl">Our teaching approach</h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {teachingApproach.map((t, i) => (
                <li key={t} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-line">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-red font-heading text-sm font-bold text-white">{i + 1}</span>
                  <span className="text-[15px] text-ink">{t}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex gap-3 rounded-2xl bg-soft p-5 text-[14.5px] text-muted ring-1 ring-line">
              <Info className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
              <p>
                Syllabus coverage, fees, batch timings and duration for {course.name} are shared directly by the institute so you always get
                current information. Send an enquiry or call <a className="font-semibold text-brand" href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a>.
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Course enquiry">
            <div className="logo-watermark rounded-3xl bg-brand-gradient p-7 text-white shadow-lift" style={{ ["--wm-size" as string]: "80%" }}>
              <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-red"><Icon className="size-7" aria-hidden="true" /></span>
              <h2 className="mt-5 text-2xl font-extrabold text-white">Interested in {course.name}?</h2>
              <p className="mt-2 text-white/85">Send an enquiry and our team will guide you on the admission process.</p>
              <div className="mt-6 grid gap-3">
                <EnquiryButton course={course.name} variant="light" size="md">ENQUIRE NOW</EnquiryButton>
                <a href={whatsappUrl(courseWhatsappMessage(course.name))} target="_blank" rel="noopener noreferrer" className={cx(btn.outlineLight, size.md)}>
                  <WhatsAppIcon className="size-5" /> WhatsApp
                </a>
                <a href={`tel:${siteConfig.phone.tel}`} className={cx(btn.outlineLight, size.md)}>
                  <Phone className="size-4" aria-hidden="true" /> {siteConfig.phone.display}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-soft py-14 sm:py-20" aria-labelledby="related-title">
          <div className="container-x">
            <h2 id="related-title" className="text-2xl font-extrabold sm:text-3xl">Related courses</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquirySection defaultCourse={course.name} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: `${course.name} Coaching`,
          description: course.overview,
          url: `${siteConfig.url}/courses/${course.slug}`,
          provider: { "@id": `${siteConfig.url}/#organization`, "@type": "EducationalOrganization", name: siteConfig.name },
        }}
      />
    </>
  );
}
