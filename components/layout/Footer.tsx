import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/config";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappUrl } from "@/lib/whatsapp";

const popular = [
  { label: "SSC", href: "/courses#group-ssc" },
  { label: "Haryana CET", href: "/courses/haryana-cet" },
  { label: "Banking", href: "/courses#group-banking" },
  { label: "Railway", href: "/courses/railway" },
  { label: "Police", href: "/courses#group-police" },
  { label: "JEE", href: "/courses/iit-jee-main" },
  { label: "NEET", href: "/courses/neet" },
  { label: "School Tuition", href: "/courses#school-tuition" },
];

export function Footer() {
  const h = "font-heading text-sm font-bold uppercase tracking-[0.16em] text-accent";
  const link = "text-[15px] text-white/75 transition hover:text-white hover:translate-x-0.5 inline-block";
  return (
    <footer className="logo-watermark wm-right bg-brand-deep pb-24 text-white lg:pb-0" style={{ ["--wm-opacity" as string]: 0.12 }}>
      <div className="h-1.5 bg-gradient-to-r from-brand-red via-accent to-brand-red" aria-hidden="true" />
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12 lg:py-16">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
            Since 2006, Dronacharya Coaching Center in Bahadurgarh has guided students preparing for competitive examinations,
            government careers, school academics and entrance tests.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-heading text-xs font-semibold tracking-[0.14em] text-accent ring-1 ring-white/15">
            ★ 100% SUCCESS · SINCE 2006
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className={h}>Quick Links</h2>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>{l.label === "Results & Achievers" ? "Results" : l.label === "Contact Us" ? "Contact" : l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Popular courses">
          <h2 className={h}>Popular Courses</h2>
          <ul className="mt-5 space-y-2.5">
            {popular.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={link}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={h}>Contact</h2>
          <ul className="mt-5 space-y-4 text-[15px] text-white/80">
            <li>
              <a href={`tel:${siteConfig.phone.tel}`} className="flex items-start gap-3 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span><span className="sr-only">Phone: </span>{siteConfig.phone.display}</span>
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white">
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>WhatsApp: {siteConfig.phone.display}</span>
              </a>
            </li>
            <li>
              <a href={siteConfig.maps.listing} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <address className="not-italic leading-relaxed">{siteConfig.address.full}</address>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                Mon – Sat: 8:00 AM – 7:00 PM
                <br />
                Sunday: Closed
              </span>
            </li>
          </ul>
          {siteConfig.social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {siteConfig.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center text-[13px] text-white/60 sm:flex-row sm:text-left">
          <p>© 2026 Dronacharya Coaching Center. All Rights Reserved.</p>
          <p className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms and Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
