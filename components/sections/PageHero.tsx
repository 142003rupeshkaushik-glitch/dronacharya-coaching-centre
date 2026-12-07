import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, crumbs, children }: Props) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="logo-watermark wm-right relative bg-soft" style={{ ["--wm-size" as string]: "min(70vw, 420px)" }}>
      <div className="bg-dots pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-x py-12 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] text-muted">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {i < all.length - 1 ? (
                  <Link href={c.path} className="hover:text-brand">{c.name}</Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-brand-dark">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="mt-6 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl text-[2.1rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </section>
  );
}
