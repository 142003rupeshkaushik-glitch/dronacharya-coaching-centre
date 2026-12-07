"use client";

import { useEffect, useState } from "react";
import { ArrowUp, GraduationCap } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappUrl } from "@/lib/whatsapp";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { cx } from "@/lib/ui";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating admission CTA */}
      <button
        type="button"
        onClick={() => openEnquiry()}
        aria-haspopup="dialog"
        className="fixed bottom-4 left-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-brand-red pl-3 pr-5 font-heading text-[13px] font-bold tracking-wide text-white shadow-[0_12px_30px_-8px_rgb(117_10_16/0.7)] ring-2 ring-white transition hover:-translate-y-0.5 hover:bg-brand-dark sm:bottom-6 sm:left-6 lg:hidden"
      >
        <span className="grid size-8 place-items-center rounded-full bg-white/15">
          <GraduationCap className="size-4" aria-hidden="true" />
        </span>
        Enquire Now
      </button>

      <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
          aria-label="Back to top"
          tabIndex={showTop ? 0 : -1}
          aria-hidden={!showTop}
          className={cx(
            "grid size-11 place-items-center rounded-full bg-white text-brand-dark shadow-lift ring-1 ring-line transition-all duration-300 hover:bg-accent-light",
            showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
          )}
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat With Us on WhatsApp"
          className="group relative inline-flex h-14 items-center gap-2 rounded-full bg-whatsapp-dark pl-3.5 pr-3.5 text-white shadow-[0_14px_30px_-10px_rgb(18_140_74/0.9)] ring-2 ring-white transition hover:-translate-y-0.5 hover:bg-[#0b6633] sm:pr-5"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.5s]" aria-hidden="true" />
          <WhatsAppIcon className="size-7" />
          <span className="hidden font-heading text-sm font-bold sm:inline">Chat With Us</span>
        </a>
      </div>
    </>
  );
}
