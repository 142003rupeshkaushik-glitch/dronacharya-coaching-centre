import { ExternalLink, PenLine, Quote, Star } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { reviewThemes, testimonials } from "@/lib/content";
import { btn, cx, size } from "@/lib/ui";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  const { googleRating } = siteConfig;
  return (
    <section id="reviews" className="section-y bg-white" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Student Reviews"
          title={<span id="reviews-title">What Students Say About Us</span>}
          description="Excerpts from reviews shared by students on our Google Maps listing."
        />

        {googleRating.show && (
          <div className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full bg-soft px-5 py-2.5 ring-1 ring-line">
            <span className="flex" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className={cx("size-4", i < Math.floor(googleRating.value) ? "fill-accent text-accent" : "text-accent/40")} />
              ))}
            </span>
            <span className="text-sm font-semibold text-ink">
              {googleRating.value} rating · {googleRating.count} Google reviews
            </span>
          </div>
        )}

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.quote} delay={i * 0.08}>
              <figure className="relative flex h-full flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-line">
                <Quote className="size-9 text-accent" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 font-heading text-xl font-semibold leading-snug text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4 text-sm text-muted">
                  <span className="grid size-9 place-items-center rounded-full bg-accent-light font-heading text-sm font-bold text-brand" aria-hidden="true">G</span>
                  {t.source}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {reviewThemes.map((t) => (
            <span key={t} className="rounded-full bg-accent-light px-4 py-2 text-[13px] font-medium text-brand-dark ring-1 ring-accent/30">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={siteConfig.maps.listing} target="_blank" rel="noopener noreferrer" className={cx(btn.primary, size.md)}>
            READ GOOGLE REVIEWS <ExternalLink className="size-4" aria-hidden="true" />
          </a>
          <a href={siteConfig.maps.listing} target="_blank" rel="noopener noreferrer" className={cx(btn.secondary, size.md)}>
            <PenLine className="size-4" aria-hidden="true" /> SHARE YOUR EXPERIENCE
          </a>
        </div>
      </div>
    </section>
  );
}
