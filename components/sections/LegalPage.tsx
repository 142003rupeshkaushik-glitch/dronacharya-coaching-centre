import { PageHero } from "./PageHero";

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={`Last updated: ${updated}`} crumbs={[{ name: title, path }]} />
      <section className="section-y bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-3xl space-y-5 text-[16px] leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-brand [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink [&_ul]:space-y-2">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
