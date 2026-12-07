import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { cx } from "@/lib/ui";

export function Logo({ compact = false, tone = "dark", className }: { compact?: boolean; tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cx("group flex items-center gap-2.5 sm:gap-3", className)} aria-label={`${siteConfig.name} – Home`}>
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        priority
        sizes="64px"
        className={cx("h-auto shrink-0 transition-transform duration-300 group-hover:rotate-[-4deg]", compact ? "w-11" : "w-12 sm:w-14")}
      />
      <span className="flex flex-col leading-none">
        <span className={cx("font-heading text-[17px] font-extrabold tracking-tight sm:text-[19px]", tone === "light" ? "text-white" : "text-brand-dark")}>
          DRONACHARYA
        </span>
        <span className={cx("mt-1 font-heading text-[10.5px] font-semibold uppercase tracking-[0.2em] sm:text-[11px]", tone === "light" ? "text-accent" : "text-accent-ink")}>
          Coaching Center
        </span>
        {!compact && (
          <span lang="hi" className={cx("mt-1 hidden font-hindi text-[11px] font-medium sm:block", tone === "light" ? "text-white/70" : "text-muted")}>
            {siteConfig.nameHindi}
          </span>
        )}
      </span>
    </Link>
  );
}
