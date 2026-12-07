import Image from "next/image";
import { BadgeCheck, MessageSquareQuote, Trophy, UserRound } from "lucide-react";
import { achievers, reportedAchievements, type Achiever } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";

/** Placeholder cards render only in development, clearly labelled. */
const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== "production";

export function AchieverCard({ a }: { a: Achiever }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-line">
      <div className="relative aspect-[4/5] bg-accent-light">
        {a.photo ? (
          <Image src={a.photo} alt={`${a.name} – ${a.exam} achiever`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
        ) : (
          <UserRound className="absolute inset-0 m-auto size-20 text-brand/30" aria-hidden="true" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-brand-red px-3 py-1 font-heading text-xs font-bold text-white">{a.year}</span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold">{a.name}</h3>
        <p className="mt-1 text-sm font-semibold text-brand">{a.exam}</p>
        <p className="mt-1 text-sm text-muted">{a.selection}</p>
        {a.testimonial && <p className="mt-3 border-l-2 border-accent pl-3 text-sm italic text-ink/80">“{a.testimonial}”</p>}
      </div>
    </article>
  );
}

function PlaceholderCard({ n }: { n: number }) {
  return (
    <article className="relative overflow-hidden rounded-3xl border-2 border-dashed border-brand/25 bg-white" aria-label="Placeholder achiever card">
      <span className="absolute right-3 top-3 z-10 rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Placeholder</span>
      <div className="grid aspect-[4/5] place-items-center bg-soft">
        <UserRound className="size-16 text-brand/25" aria-hidden="true" />
      </div>
      <div className="p-5 text-sm text-muted">
        <p className="font-heading text-base font-bold text-ink/50">Student name #{n}</p>
        <p>Examination · Selection details · Year</p>
        <p className="mt-2 text-xs">Development placeholder — replace with verified data in <code>lib/content.ts</code>.</p>
      </div>
    </article>
  );
}

export function AchieversSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section id="results" className="logo-watermark wm-left section-y bg-soft" aria-labelledby="results-title">
      <div className="container-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Results & Achievers"
          title={<span id="results-title">Our Achievers. Our Pride.</span>}
          description="Every achievement represents dedication, hard work, and the pursuit of a better future."
        />

        {achievers.length > 0 && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievers.map((a) => (
              <Reveal key={a.name + a.year}>
                <AchieverCard a={a} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {reportedAchievements.map((r, i) => (
            <Reveal key={r.exam} delay={i * 0.08}>
              <article className="flex h-full gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-line">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white">
                  <Trophy className="size-7" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">Reported by a student</p>
                  <h3 className="mt-1 text-xl font-bold">{r.exam}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.detail}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted">
                    <MessageSquareQuote className="size-3.5" aria-hidden="true" /> Source: Google review (shared anonymously)
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {achievers.length === 0 &&
          (SHOW_PLACEHOLDERS ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <PlaceholderCard key={n} n={n} />
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 flex max-w-3xl items-start gap-4 rounded-3xl border border-dashed border-brand/30 bg-white/80 p-6 text-left">
              <BadgeCheck className="mt-0.5 size-6 shrink-0 text-brand-red" aria-hidden="true" />
              <p className="text-[15px] leading-relaxed text-muted">
                <strong className="text-ink">Achiever profiles are being verified.</strong> We publish student names, photographs and
                selection details only after confirming them and receiving the student&apos;s permission. Are you a Dronacharya achiever?
                Share your success with us on WhatsApp.
              </p>
            </div>
          ))}

        <div className="mt-10 text-center">
          <EnquiryButton size="lg">
            <Trophy className="size-5" aria-hidden="true" /> START YOUR SUCCESS JOURNEY
          </EnquiryButton>
        </div>
      </div>
    </section>
  );
}
