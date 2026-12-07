"use client";

import Link from "next/link";
import { tickerItems, type TickerItem } from "@/lib/content";
import { uiIcons } from "@/components/ui/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";

function Items({ duplicate = false }: { duplicate?: boolean }) {
  const { goToEnquiry } = useEnquiry();
  const tab = duplicate ? -1 : undefined;
  const linkCls = "rounded px-0.5 transition-colors hover:text-accent focus-visible:text-accent underline-offset-4 hover:underline";

  return (
    <ul className={duplicate ? "ticker-dup flex shrink-0 items-center" : "flex shrink-0 items-center"} aria-hidden={duplicate || undefined}>
      {tickerItems.map((item: TickerItem, i) => {
        const Icon = uiIcons[item.icon];
        return (
          <li key={i} className="flex shrink-0 items-center">
            <span className="flex items-center gap-2 whitespace-nowrap px-5 font-heading text-[12px] font-semibold tracking-[0.08em] sm:text-[13px]">
              <Icon className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
              {item.parts.map((p, j) => (
                <span key={j} className="flex items-center gap-2">
                  {j > 0 && <span className="text-accent" aria-hidden="true">|</span>}
                  {p.action === "enquire" ? (
                    <button type="button" tabIndex={tab} onClick={() => goToEnquiry()} className={`${linkCls} font-bold text-accent`}>
                      {p.text}
                    </button>
                  ) : p.href ? (
                    <Link href={p.href} tabIndex={tab} className={linkCls}>
                      {p.text}
                    </Link>
                  ) : (
                    <span>{p.text}</span>
                  )}
                </span>
              ))}
            </span>
            <span className="flex items-center gap-1 text-accent/80" aria-hidden="true">
              <span className="h-px w-3 bg-accent/50" />
              <span className="size-1.5 rotate-45 bg-accent" />
              <span className="h-px w-3 bg-accent/50" />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function AnnouncementTicker() {
  return (
    <section aria-label="Announcements" className="ticker relative z-30 overflow-hidden bg-brand-dark text-white">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden items-center bg-brand-red pl-4 pr-3 font-heading text-[11px] font-bold uppercase tracking-[0.18em] shadow-[8px_0_16px_-6px_rgb(0_0_0/0.4)] sm:flex">
        <span className="mr-2 size-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
        Updates
      </div>
      <div className="ticker-scroll ticker-mask h-10 sm:ml-28 sm:h-11">
        <div className="ticker-track flex h-full w-max items-center">
          <Items />
          <Items duplicate />
        </div>
      </div>
    </section>
  );
}
