import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappUrl } from "@/lib/whatsapp";

export function EnquirySection({ defaultCourse, title }: { defaultCourse?: string; title?: string }) {
  return (
    <section id="enquiry" className="logo-watermark wm-left section-y relative bg-brand-deep" aria-labelledby="enquiry-title" style={{ ["--wm-opacity" as string]: 0.12 }}>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgb(181_18_27/0.65),transparent_60%)]" aria-hidden="true" />
      <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="text-white lg:sticky lg:top-28 lg:self-start">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-accent ring-1 ring-white/20">
            <span className="size-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" /> Admissions Open
          </p>
          <h2 id="enquiry-title" className="mt-4 text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl lg:text-[2.75rem]">
            {title ?? (
              <>
                TAKE THE FIRST STEP TOWARDS <span className="text-accent">YOUR SUCCESS!</span>
              </>
            )}
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/80">
            Tell us about your academic goals. Our team can help you understand available courses and the admission process.
          </p>

          <ol className="mt-8 space-y-3">
            {["Fill in your details", "WhatsApp opens with your enquiry ready", "Press SEND — our team gets back to you"].map((s, i) => (
              <li key={s} className="flex items-center gap-3 text-[15px] text-white/90">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-heading text-sm font-bold text-brand-deep">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={`tel:${siteConfig.phone.tel}`} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 transition hover:bg-white/15">
              <Phone className="size-5 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-xs text-white/60">Call us</span>
                <span className="font-heading font-semibold text-white">{siteConfig.phone.display}</span>
              </span>
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 transition hover:bg-white/15">
              <WhatsAppIcon className="size-5 text-accent" />
              <span>
                <span className="block text-xs text-white/60">WhatsApp</span>
                <span className="font-heading font-semibold text-white">Chat with us</span>
              </span>
            </a>
          </div>
          <ul className="mt-6 space-y-2 text-sm text-white/70">
            <li className="flex gap-2"><Clock className="size-4 shrink-0 text-accent" aria-hidden="true" /> Mon–Sat 8:00 AM – 7:00 PM · Sunday closed</li>
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" /> Metro Pillar 844, Railway Road, Bahadurgarh</li>
            <li className="flex gap-2"><ShieldCheck className="size-4 shrink-0 text-accent" aria-hidden="true" /> Your details are used only to respond to your enquiry.</li>
          </ul>
        </div>

        <EnquiryForm defaultCourse={defaultCourse} />
      </div>
    </section>
  );
}
