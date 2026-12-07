import { methodology } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Brain, Lightbulb, MessageCircleQuestion, PencilLine, Repeat, TrendingUp } from "lucide-react";

const icons = [Lightbulb, Repeat, PencilLine, MessageCircleQuestion, Brain, TrendingUp];

export function Methodology() {
  return (
    <section id="methodology" className="section-y relative overflow-hidden bg-brand-gradient text-white" aria-labelledby="method-title">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          tone="light"
          eyebrow="Teaching Methodology"
          title={<span id="method-title">Learning Beyond the Classroom</span>}
          description="A six-step process that turns daily effort into steady improvement."
        />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {methodology.map((m, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={m.title} delay={i * 0.07} className="relative">
                <div className="h-full rounded-3xl bg-white/[0.08] p-6 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/[0.12]">
                  <div className="flex items-center gap-4">
                    <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-brand-red shadow-lg">
                      <Icon className="size-6" aria-hidden="true" />
                      <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-accent font-heading text-xs font-bold text-brand-deep ring-2 ring-brand">
                        {i + 1}
                      </span>
                    </span>
                    <h3 className="text-lg font-bold leading-snug text-white">{m.title}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/80">{m.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
