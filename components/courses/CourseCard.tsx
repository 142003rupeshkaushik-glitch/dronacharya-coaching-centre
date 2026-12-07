"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import type { Course } from "@/lib/courses";
import { getCategory, teachingApproach } from "@/lib/courses";
import { courseIcons, WhatsAppIcon } from "@/components/ui/Icons";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { courseWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { cx } from "@/lib/ui";

export function CourseCard({ course }: { course: Course }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const Icon = courseIcons[course.icon];
  const cat = getCategory(course.category);
  const verify = course.status === "verify";

  return (
    <article
      data-course={course.slug}
      className="group relative flex h-full flex-col rounded-3xl bg-white p-5 shadow-card ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:ring-accent/40 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white shadow-[0_10px_20px_-10px_rgb(161_15_23/0.8)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="rounded-full bg-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-dark ring-1 ring-line">
          {cat.shortLabel}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-ink">
        <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
          {course.name}
        </Link>
      </h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{course.short}</p>

      {verify && (
        <p className="mt-3 inline-flex items-start gap-1.5 rounded-xl bg-accent-light px-3 py-2 text-[12.5px] font-medium text-accent-ink ring-1 ring-accent/30">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          Availability to be confirmed — please enquire
        </p>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="relative z-10 mt-4 inline-flex w-fit items-center gap-1 text-[13.5px] font-semibold text-brand hover:text-brand-dark"
      >
        {open ? "Hide details" : "View details"}
        <ChevronDown className={cx("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>

      <div id={panelId} className={cx("grid transition-all duration-300", open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} hidden={!open}>
        <div className="overflow-hidden">
          <div className="rounded-2xl bg-soft p-4 text-[13.5px] ring-1 ring-line">
            <p className="font-semibold text-ink">Suitable for</p>
            <ul className="mt-1.5 space-y-1 text-muted">
              {course.audience.map((a) => (
                <li key={a} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand-red" aria-hidden="true" />{a}</li>
              ))}
            </ul>
            <p className="mt-3 font-semibold text-ink">How we teach</p>
            <ul className="mt-1.5 space-y-1 text-muted">
              {teachingApproach.slice(0, 3).map((a) => (
                <li key={a} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand-red" aria-hidden="true" />{a}</li>
              ))}
            </ul>
            <Link href={`/courses/${course.slug}`} className="relative z-10 mt-3 inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              Full course page <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-auto flex items-center gap-2 pt-5">
        <EnquiryButton course={course.name} size="sm" className="min-w-0 flex-1 whitespace-nowrap !px-3 !text-[12.5px]">
          Enquire About This Course
        </EnquiryButton>
        <a
          href={whatsappUrl(courseWhatsappMessage(course.name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${course.name} on WhatsApp`}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e9fbef] text-whatsapp-dark ring-1 ring-whatsapp/30 transition hover:bg-whatsapp-dark hover:text-white"
        >
          <WhatsAppIcon className="size-5" />
        </a>
      </div>
    </article>
  );
}
