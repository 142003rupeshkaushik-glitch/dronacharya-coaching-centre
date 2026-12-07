"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/config";
import { btn, cx, size } from "@/lib/ui";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { whatsappUrl } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation.
  useEffect(() => {
    drawerRef.current?.close();
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const closeDrawer = () => drawerRef.current?.close();

  return (
    <header
      className={cx(
        "sticky top-0 z-40 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 transition-shadow duration-300",
        scrolled ? "border-line shadow-[0_8px_30px_-12px_rgb(117_10_16/0.25)]" : "border-transparent",
      )}
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-4 sm:h-[76px]">
        <Logo />

        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cx(
                    "relative rounded-full px-3 py-2 text-[14px] font-medium transition-colors",
                    isActive(l.href) ? "text-brand" : "text-ink/80 hover:text-brand",
                  )}
                >
                  {l.label}
                  {isActive(l.href) && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-red" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-brand-dark transition hover:bg-accent-light 2xl:flex"
          >
            <Phone className="size-4" aria-hidden="true" /> {siteConfig.phone.display}
          </a>
          <button type="button" onClick={() => openEnquiry()} className={cx(btn.primary, size.sm, "max-sm:hidden lg:h-11 lg:px-5")} aria-haspopup="dialog">
            ENQUIRE NOW
          </button>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-10 place-items-center rounded-full bg-[#e9fbef] text-whatsapp-dark ring-1 ring-whatsapp/30 transition hover:bg-whatsapp hover:text-white xl:hidden"
            aria-label="Chat with us on WhatsApp"
          >
            <WhatsAppIcon className="size-5" />
          </a>
          <button
            type="button"
            onClick={() => drawerRef.current?.showModal()}
            className="grid size-10 place-items-center rounded-full bg-soft text-brand-dark ring-1 ring-line transition hover:bg-accent-light xl:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile / tablet navigation drawer (native dialog = focus trap + Esc) */}
      <dialog
        ref={drawerRef}
        aria-label="Site menu"
        onClick={(e) => e.target === drawerRef.current && closeDrawer()}
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(88vw,380px)] max-w-none overflow-y-auto bg-white p-0 shadow-2xl"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Logo compact />
            <button type="button" onClick={closeDrawer} className="grid size-10 place-items-center rounded-full bg-soft text-brand-dark ring-1 ring-line" aria-label="Close menu">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="flex-1 px-3 py-4">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={closeDrawer}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cx(
                      "flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-semibold transition",
                      isActive(l.href) ? "bg-accent-light text-brand" : "text-ink hover:bg-soft",
                    )}
                  >
                    {l.label}
                    <ChevronRight className="size-4 opacity-50" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-line bg-soft px-5 py-5">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                openEnquiry();
              }}
              className={cx(btn.primary, size.md, "w-full")}
            >
              ENQUIRE NOW
            </button>
            <div className="grid grid-cols-2 gap-3">
              <a href={`tel:${siteConfig.phone.tel}`} className={cx(btn.secondary, size.sm, "w-full")}>
                <Phone className="size-4" aria-hidden="true" /> Call
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={cx(btn.whatsapp, size.sm, "w-full")}>
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
            <p className="flex items-start gap-2 pt-1 text-xs leading-relaxed text-muted">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true" /> Metro Pillar 844, Railway Road, Bahadurgarh
            </p>
            <p className="flex items-center gap-2 text-xs text-muted">
              <Clock className="size-3.5 shrink-0 text-brand" aria-hidden="true" /> {siteConfig.hours.summary} · Sunday closed
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
