import { features } from "@/lib/content";
import { uiIcons } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section id="why" className="logo-watermark wm-top section-y bg-white" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Dronacharya"
          title={<span id="why-title">Why Students Choose Dronacharya</span>}
          description="A focused, disciplined and supportive approach to preparation — built over years of teaching in Bahadurgarh."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = uiIcons[f.icon];
            return (
              <Reveal as="li" key={f.title} delay={(i % 4) * 0.06}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white/90 p-6 shadow-card ring-1 ring-line backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:ring-accent/40">
                  <span className="absolute right-5 top-4 font-heading text-4xl font-extrabold text-brand/[0.07] transition group-hover:text-brand/15" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent-light text-brand-red ring-1 ring-accent/30 transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[17px] font-bold leading-snug">{f.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{f.text}</p>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-red to-accent transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
