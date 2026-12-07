import { Clock, Landmark, MapPin, Navigation, Phone, GraduationCap } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { btn, cx, size } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { CopyButton } from "@/components/ui/CopyButton";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";

export function ContactSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const { address, phone, hours, maps, geo } = siteConfig;
  return (
    <section id="contact" className="section-y bg-white" aria-labelledby="contact-title">
      <div className="container-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Contact Us"
          title={<span id="contact-title">Visit Dronacharya Coaching Center</span>}
          description="Find us in the corner building under the metro line on Railway Road, Bahadurgarh."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl bg-soft p-6 ring-1 ring-line sm:p-8">
            <p className="font-heading text-xl font-bold text-ink">{siteConfig.name}</p>
            <p lang="hi" className="font-hindi text-sm text-muted">{siteConfig.nameHindi}</p>

            <dl className="mt-6 space-y-5 text-[15px]">
              <div className="flex gap-4">
                <dt className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand-red ring-1 ring-line"><MapPin className="size-5" aria-hidden="true" /><span className="sr-only">Address</span></dt>
                <dd>
                  <address className="not-italic leading-relaxed text-ink">{address.full}</address>
                  <p className="mt-1 text-xs text-muted">Plus Code: {address.plusCode} · {geo.lat}, {geo.lng}</p>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand-red ring-1 ring-line"><Landmark className="size-5" aria-hidden="true" /><span className="sr-only">Landmarks</span></dt>
                <dd>
                  <ul className="space-y-1 text-ink">
                    {address.landmarks.map((l) => (
                      <li key={l} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{l}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand-red ring-1 ring-line"><Phone className="size-5" aria-hidden="true" /><span className="sr-only">Phone</span></dt>
                <dd className="self-center">
                  <a href={`tel:${phone.tel}`} className="font-heading text-lg font-semibold text-ink hover:text-brand">{phone.display}</a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand-red ring-1 ring-line"><Clock className="size-5" aria-hidden="true" /><span className="sr-only">Working hours</span></dt>
                <dd>
                  <table className="text-ink">
                    <tbody>
                      {hours.rows.map((r) => (
                        <tr key={r.days}>
                          <th scope="row" className="pr-4 text-left font-medium">{r.days}</th>
                          <td className={r.time === "Closed" ? "font-semibold text-brand-red" : ""}>{r.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </dd>
              </div>
            </dl>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={`tel:${phone.tel}`} className={cx(btn.primary, size.md)}>
                <Phone className="size-4" aria-hidden="true" /> Call Now
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={cx(btn.whatsapp, size.md)}>
                <WhatsAppIcon className="size-5" /> WhatsApp Us
              </a>
              <a href={maps.directions} target="_blank" rel="noopener noreferrer" className={cx(btn.secondary, size.md)}>
                <Navigation className="size-4" aria-hidden="true" /> Get Directions
              </a>
              <CopyButton text={`${siteConfig.name}, ${address.full}`} label="Copy Address" className={cx(btn.secondary, size.md)} />
              <EnquiryButton size="md" variant="light" className="ring-2 ring-brand/15 sm:col-span-2">
                <GraduationCap className="size-4" aria-hidden="true" /> Enquire Now
              </EnquiryButton>
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-soft shadow-card ring-1 ring-line lg:min-h-full">
            <iframe
              title="Map showing Dronacharya Coaching Center, Railway Road, Bahadurgarh"
              src={maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
              allowFullScreen
            />
            <a
              href={maps.listing}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-white/95 p-3 pl-4 text-sm shadow-lift ring-1 ring-line backdrop-blur sm:right-auto"
            >
              <span>
                <span className="block font-heading font-bold text-ink">Open in Google Maps</span>
                <span className="text-xs text-muted">Official listing · Near Metro Pillar 844</span>
              </span>
              <span className="grid size-9 place-items-center rounded-full bg-brand-red text-white"><Navigation className="size-4" aria-hidden="true" /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
