import { cx } from "@/lib/ui";

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "center", tone = "dark", as: Tag = "h2", className }: Props) {
  const light = tone === "light";
  return (
    <div className={cx("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && (
        <p
          className={cx(
            "mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-heading text-[11px] font-semibold uppercase tracking-[0.18em]",
            light ? "bg-white/10 text-accent-light ring-1 ring-white/20" : "bg-accent-light text-brand-dark ring-1 ring-accent/30",
          )}
        >
          <span className={cx("size-1.5 rounded-full", light ? "bg-accent" : "bg-brand-red")} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={cx(
          "text-[1.75rem] font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.6rem]",
          light ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cx("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-white/80" : "text-muted")}>{description}</p>
      )}
    </div>
  );
}
