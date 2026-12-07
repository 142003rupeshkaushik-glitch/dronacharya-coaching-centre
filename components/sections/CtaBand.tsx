import { Phone, GraduationCap } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { btn, cx, size } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function CtaBand({ title = "Ready to begin your preparation?", text = "Admissions are open. Send us an enquiry and our team will guide you on courses and the admission process.", course }: { title?: string; text?: string; course?: string }) {
  return (
    <section className="py-14 sm:py-20" aria-label="Admission enquiry">
      <div className="container-x">
        <div className="logo-watermark wm-right relative rounded-[2rem] bg-brand-gradient px-6 py-10 text-white shadow-lift sm:px-12 sm:py-14" style={{ ["--wm-size" as string]: "min(60vw, 380px)" }}>
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h2>
              <p className="mt-3 max-w-xl text-white/85 sm:text-lg">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row lg:justify-end">
              <EnquiryButton course={course} variant="light" size="lg">
                <GraduationCap className="size-5" aria-hidden="true" /> ENQUIRE NOW
              </EnquiryButton>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={cx(btn.outlineLight, size.lg)}>
                <WhatsAppIcon className="size-5" /> WhatsApp
              </a>
              <a href={`tel:${siteConfig.phone.tel}`} className={cx(btn.outlineLight, size.lg)}>
                <Phone className="size-4" aria-hidden="true" /> Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
