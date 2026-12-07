import { Award, Bike, Gift, HelpCircle, ImageIcon, Medal, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";

const pillars = [
  { icon: Award, title: "Scholarship Recognition", text: "Recognising student potential and rewarding academic dedication." },
  { icon: Gift, title: "Student Prizes", text: "Past recognitions shown in our promotional material include prizes such as bicycles." },
  { icon: Medal, title: "Achievement Ceremonies", text: "Celebrating hard work in front of peers, parents and teachers." },
  { icon: Sparkles, title: "Motivation to Excel", text: "Encouraging consistency, discipline and healthy competition." },
];

export function ScholarshipSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section id="scholarships" className="section-y bg-white" aria-labelledby="scholarship-title">
      <div className="container-x">
        <div className="logo-watermark wm-right rounded-[2rem] bg-gradient-to-br from-accent-light via-[#fff6ea] to-white p-6 ring-1 ring-accent/30 sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeading
                as={headingAs}
                align="left"
                eyebrow="Scholarship Program"
                title={
                  <span id="scholarship-title">
                    SUCCESS IS <span className="text-gradient-brand">AWARDED</span> HERE!
                  </span>
                }
                description="Encouraging dedication, rewarding hard work, and supporting students through scholarship opportunities."
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <EnquiryButton course="Scholarship Programme" size="md">
                  <Award className="size-4" aria-hidden="true" /> SCHOLARSHIP ENQUIRY
                </EnquiryButton>
                <EnquiryButton course="Scholarship Programme" variant="secondary" size="md">
                  <HelpCircle className="size-4" aria-hidden="true" /> ASK ABOUT ELIGIBILITY
                </EnquiryButton>
                <EnquiryButton variant="ghost" size="md">
                  ENQUIRE FOR ADMISSION →
                </EnquiryButton>
              </div>
              <p className="mt-5 text-sm text-muted">
                Scholarship amounts, eligibility and dates are shared directly by the institute — please enquire for current details.
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06}>
                  <div className="h-full rounded-3xl bg-white p-5 shadow-card ring-1 ring-line">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-gradient text-white">
                      <p.icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold">{p.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="relative mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["Scholarship ceremony", "Prize distribution", "Bicycle prizes", "Proud achievers"].map((t, i) => (
              <figure key={t} className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-brand/25 bg-white/70 p-3 text-center">
                <div>
                  {i === 2 ? <Bike className="mx-auto size-7 text-brand/40" aria-hidden="true" /> : <ImageIcon className="mx-auto size-7 text-brand/40" aria-hidden="true" />}
                  <figcaption className="mt-2 text-[12.5px] font-semibold text-ink/70">{t}</figcaption>
                  <p className="text-[11px] text-muted">Photo coming soon</p>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
