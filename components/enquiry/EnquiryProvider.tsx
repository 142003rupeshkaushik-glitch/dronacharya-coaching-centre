"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import { siteConfig } from "@/lib/config";

interface EnquiryCtx {
  /** Opens the admission enquiry dialog, optionally with a course preselected. */
  openEnquiry: (course?: string) => void;
  /** Scrolls to the on-page enquiry form if present, otherwise opens the dialog. */
  goToEnquiry: (course?: string) => void;
}

const Ctx = createContext<EnquiryCtx | null>(null);

export function useEnquiry() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ course: string; key: number }>({ course: "", key: 0 });

  const openEnquiry = useCallback((course = "") => {
    setState((s) => ({ course, key: s.key + 1 }));
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  }, []);

  const goToEnquiry = useCallback(
    (course?: string) => {
      // Pages kept alive by React Activity stay in the DOM (hidden), so pick the visible form.
      const el = [...document.querySelectorAll<HTMLElement>('[id="enquiry"]')].find((e) => e.getClientRects().length > 0);
      if (el && !course) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        const first = el.querySelector<HTMLInputElement>("input, select");
        window.setTimeout(() => first?.focus({ preventScroll: true }), 600);
      } else {
        openEnquiry(course);
      }
    },
    [openEnquiry],
  );

  // Open the dialog when the URL hash is #enquire (shareable link: /#enquire).
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#enquire") {
        openEnquiry();
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [openEnquiry]);

  const close = () => dialogRef.current?.close();

  return (
    <Ctx.Provider value={{ openEnquiry, goToEnquiry }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="enquiry-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-brand-gradient px-5 py-4 text-white sm:px-7 sm:py-5">
          <div>
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Admissions Open</p>
            <h2 id="enquiry-dialog-title" className="mt-1 font-heading text-lg font-bold leading-snug text-white sm:text-xl">
              Take the first step towards your success!
            </h2>
            {state.course && <p className="mt-1 text-sm text-white/85">Course: <strong>{state.course}</strong></p>}
          </div>
          <button
            type="button"
            onClick={close}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
            aria-label="Close enquiry form"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 py-6 sm:px-7">
          <EnquiryForm key={state.key} defaultCourse={state.course} variant="plain" />
          <p className="mt-4 text-center text-sm text-muted">
            Prefer to talk? Call{" "}
            <a href={`tel:${siteConfig.phone.tel}`} className="font-semibold text-brand underline-offset-2 hover:underline">
              {siteConfig.phone.display}
            </a>
          </p>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
