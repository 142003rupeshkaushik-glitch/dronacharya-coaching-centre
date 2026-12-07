import { trustItems } from "@/lib/content";
import { uiIcons } from "@/components/ui/Icons";

export function TrustStrip() {
  return (
    <section aria-label="Highlights" className="relative z-10 -mt-6 lg:-mt-10">
      <div className="container-x">
        <ul className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-line sm:grid-cols-3 lg:grid-cols-5">
          {trustItems.map((t, i) => {
            const Icon = uiIcons[t.icon];
            return (
              <li
                key={t.title}
                className={`flex flex-col items-center gap-2 border-line px-3 py-5 text-center sm:flex-row sm:items-start sm:gap-3 sm:px-5 sm:py-6 sm:text-left ${i < 4 ? "lg:border-r" : ""} ${i % 2 === 0 ? "border-r sm:border-r-0" : ""} ${i < 3 ? "border-b sm:border-b lg:border-b-0" : i === 3 ? "border-b sm:border-b-0" : ""} ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent-light text-brand-red ring-1 ring-accent/30">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-heading text-[14px] font-bold leading-snug text-ink sm:text-[15px]">{t.title}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-muted sm:text-[13px]">{t.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
