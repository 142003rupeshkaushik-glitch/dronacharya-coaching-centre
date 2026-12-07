import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, CalendarCheck2, CheckCircle2, GraduationCap, PencilLine, Star, Trophy } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { btn, cx, size } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { WhatsAppIcon } from "@/components/ui/Icons";

const indicators = [
  "Established in 2006",
  "Experienced Faculty",
  "Multiple Competitive Exam Courses",
  "Daily Problem-Solving Classes",
  "Scholarship Opportunities",
];

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const { googleRating } = siteConfig;
  return (
    <section className="logo-watermark wm-left relative bg-white" aria-labelledby="hero-title">
      <div className="bg-dots pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[520px] rounded-full bg-accent-light blur-3xl" aria-hidden="true" />

      <div className="container-x grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-24 lg:pt-16">
        {/* Copy */}
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full bg-accent-light py-1 pl-1 pr-4 text-[13px] font-semibold text-brand-dark ring-1 ring-accent/30" style={d(0)}>
            <span className="rounded-full bg-brand-red px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-white">Admissions Open</span>
            Bahadurgarh · Since 2006
          </p>

          <h1 id="hero-title" className="mt-6">
            <span className="rise block font-heading text-base font-semibold text-brand-dark sm:text-lg" style={d(80)}>
              Dronacharya Coaching Center <span lang="hi" className="font-hindi font-medium text-muted">· {siteConfig.wordmarkHindi}</span>
            </span>
            <span className="rise mt-2 block text-[3.4rem] font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.4rem]" style={d(160)}>
              <span className="text-gradient-brand">100%</span> <span className="text-ink">SUCCESS</span>
            </span>
          </h1>
          <p className="rise mt-5 font-heading text-xl font-semibold text-ink sm:text-2xl" style={d(240)}>
            Your Preparation. Our Guidance. <span className="text-brand-red">Your Success.</span>
          </p>
          <p className="rise mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]" style={d(320)}>
            Preparing students for competitive examinations, government careers, school academics, and professional opportunities with
            dedicated faculty and student-focused learning since 2006.
          </p>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={d(400)}>
            <EnquiryButton size="lg" mode="scroll" className="w-full sm:w-auto">
              <GraduationCap className="size-5" aria-hidden="true" /> ENQUIRE FOR ADMISSION
            </EnquiryButton>
            <Link href="/courses" className={cx(btn.secondary, size.lg, "w-full sm:w-auto")}>
              EXPLORE OUR COURSES <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={cx(btn.whatsapp, size.lg, "w-full sm:w-auto")}>
              <WhatsAppIcon className="size-5" /> CHAT ON WHATSAPP
            </a>
          </div>

          <ul className="rise mt-9 grid gap-x-6 gap-y-2.5 sm:grid-cols-2" style={d(480)} aria-label="Why students trust us">
            {indicators.map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
                <CheckCircle2 className="size-5 shrink-0 text-brand-red" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="rise relative mx-auto w-full max-w-[460px] lg:max-w-[520px]" style={d(200)} aria-hidden="true">
          <div className="relative aspect-square">
            <div className="absolute inset-[4%] rounded-full bg-gradient-to-br from-accent-light via-white to-[#ffe2bf] shadow-[inset_0_0_60px_rgb(247_148_29/0.25)]" />
            <div className="absolute inset-[4%] animate-spin-slow rounded-full border-2 border-dashed border-brand/25" />
            <div className="absolute inset-[14%] rounded-full border border-accent/40" />
            <div className="absolute inset-[18%] grid place-items-center">
              <Image
                src={siteConfig.logo.src}
                alt=""
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                priority
                sizes="(min-width: 1024px) 340px, 60vw"
                className="h-auto w-full drop-shadow-[0_24px_40px_rgb(117_10_16/0.35)]"
              />
            </div>

            <FloatCard className="left-0 top-[8%] sm:-left-4" icon={<CalendarCheck2 className="size-5" />} title="Since 2006" text="Trusted in Bahadurgarh" delay="0s" />
            <FloatCard className="right-0 top-[30%] sm:-right-6" icon={<PencilLine className="size-5" />} title="Daily Practice" text="Problem-solving classes" delay="1.2s" />
            <FloatCard className="bottom-[16%] left-0 sm:-left-8" icon={<BookOpenCheck className="size-5" />} title="Saturday Quiz" text="Weekly competitions" delay="2.4s" />
            <FloatCard className="bottom-[2%] right-[4%]" icon={<Trophy className="size-5" />} title="Scholarships" text="Success is awarded here" delay="0.6s" />
          </div>
          {googleRating.show && (
            <div className="absolute -top-2 right-[6%] flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-card ring-1 ring-line">
              <Star className="size-3.5 fill-accent text-accent" /> {googleRating.value} on Google
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function FloatCard({ className, icon, title, text, delay }: { className: string; icon: React.ReactNode; title: string; text: string; delay: string }) {
  return (
    <div
      className={cx("absolute flex animate-float items-center gap-2.5 rounded-2xl bg-white/95 p-2.5 pr-4 shadow-lift ring-1 ring-line backdrop-blur", className)}
      style={{ animationDelay: delay }}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white sm:size-10">{icon}</span>
      <span className="leading-tight">
        <span className="block font-heading text-[13px] font-bold text-ink sm:text-sm">{title}</span>
        <span className="block text-[11px] text-muted sm:text-xs">{text}</span>
      </span>
    </div>
  );
}
