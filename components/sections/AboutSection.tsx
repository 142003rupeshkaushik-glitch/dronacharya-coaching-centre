import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { aboutHighlights } from "@/lib/content";
import { btn, cx, size } from "@/lib/ui";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="about" className="logo-watermark wm-right section-y bg-soft" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-lg">
            <div className="absolute -inset-3 rotate-[-3deg] rounded-[2rem] bg-brand-gradient opacity-90" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-8 shadow-lift sm:p-10">
              <div className="flex items-center gap-5">
                <Image src={siteConfig.logo.src} alt={siteConfig.logo.alt} width={siteConfig.logo.width} height={siteConfig.logo.height} sizes="112px" className="h-auto w-24 sm:w-28" />
                <div>
                  <p className="font-heading text-5xl font-extrabold text-brand-red sm:text-6xl">2006</p>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">Year established</p>
                </div>
              </div>
              <div className="mt-8 rounded-2xl bg-accent-light p-5 ring-1 ring-accent/30">
                <Quote className="size-6 text-brand-red" aria-hidden="true" />
                <p className="mt-2 font-heading text-lg font-semibold leading-snug text-brand-dark">
                  Building dreams, shaping careers since 2006.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  ["5", "Course categories"],
                  ["6", "Days a week"],
                  ["1", "Goal — your success"],
                ].map(([n, l]) => (
                  <div key={l} className="rounded-2xl bg-soft px-2 py-4 ring-1 ring-line">
                    <p className="font-heading text-2xl font-bold text-ink">{n}</p>
                    <p className="mt-1 text-[11.5px] leading-tight text-muted">{l}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-sm text-muted">
                <span lang="hi" className="font-hindi text-base font-bold text-brand-dark">{siteConfig.nameHindi}</span>
                <br />
                Railway Road, Bahadurgarh
              </p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading align="left" eyebrow="About Us" title={<span id="about-title">About Dronacharya Coaching Center</span>} />
          <Reveal>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">
              Dronacharya Coaching Center is an educational coaching institute established in 2006. The institute focuses on helping
              students prepare for competitive examinations, government recruitment opportunities, school academics, and professional
              courses through dedicated faculty and a supportive learning environment.
            </p>
          </Reveal>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {aboutHighlights.map((h, i) => (
              <Reveal as="li" key={h} delay={i * 0.04} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 text-[14.5px] font-medium text-ink shadow-card ring-1 ring-line">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-red" aria-hidden="true" />
                {h}
              </Reveal>
            ))}
          </ul>
          {showCta && (
            <Link href="/about" className={cx(btn.primary, size.md, "mt-8")}>
              KNOW MORE ABOUT US <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
