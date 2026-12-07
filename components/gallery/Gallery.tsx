"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryCategories, galleryItems, type GalleryItem } from "@/lib/content";
import { cx } from "@/lib/ui";

function Tile({ item, large = false }: { item: GalleryItem; large?: boolean }) {
  if (item.src) {
    return (
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width ?? 1200}
        height={item.height ?? 900}
        loading="lazy"
        sizes={large ? "90vw" : "(min-width:1024px) 25vw, 50vw"}
        className={cx("size-full", large ? "max-h-[75dvh] w-auto object-contain" : "object-cover transition-transform duration-500 group-hover:scale-105")}
      />
    );
  }
  return (
    <div className={cx("relative grid size-full place-items-center overflow-hidden bg-gradient-to-br from-accent-light via-white to-[#ffe7cc] p-4 text-center", large && "aspect-[4/3] w-[min(90vw,900px)] rounded-2xl")}>
      <div className="bg-dots absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative">
        <span className={cx("mx-auto grid place-items-center rounded-full bg-white text-brand-red shadow-card ring-1 ring-line", large ? "size-20" : "size-12")}>
          <Camera className={large ? "size-9" : "size-5"} aria-hidden="true" />
        </span>
        <p className={cx("mt-3 font-heading font-bold text-ink", large ? "text-2xl" : "text-[13.5px]")}>{item.caption}</p>
        <p className={cx("mt-1 font-semibold uppercase tracking-[0.14em] text-accent-ink", large ? "text-sm" : "text-[10px]")}>Photo coming soon</p>
      </div>
    </div>
  );
}

export function Gallery({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [filter, setFilter] = useState<string>("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const [dir, setDir] = useState(1);

  const items = (filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter)).slice(0, limit);
  const current = index !== null ? items[index] : null;

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const onClose = () => setIndex(null);
    dlg.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => {
      dlg.removeEventListener("keydown", onKey);
      dlg.removeEventListener("close", onClose);
    };
  }, [go]);

  // Touch swipe support
  const touchX = useRef<number | null>(null);

  return (
    <div>
      {showFilters && (
        <div className="-mx-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="mx-auto flex w-max gap-2" role="group" aria-label="Filter gallery by category">
            {["All", ...galleryCategories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={cx(
                  "whitespace-nowrap rounded-full px-4 py-2 text-[13.5px] font-semibold ring-1 transition",
                  filter === c ? "bg-brand-red text-white ring-brand-red" : "bg-white text-ink/80 ring-line hover:text-brand hover:ring-accent/50",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <p className="mt-10 text-center text-muted">Photos for this category will be added soon.</p>
      ) : (
        <ul className="mt-8 grid grid-flow-row-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4">
          {items.map((item, i) => (
            <li key={item.caption + i} className={cx(i % 5 === 0 && "row-span-2", i % 7 === 3 && "sm:col-span-2")}>
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block size-full overflow-hidden rounded-2xl ring-1 ring-line"
                aria-label={`Open ${item.caption} (${item.category}) in viewer`}
              >
                <Tile item={item} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/80 to-transparent p-3 text-left text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.category}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label="Gallery viewer"
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        <div
          className="flex h-full flex-col items-center justify-center gap-4 p-4"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button type="button" onClick={close} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Close viewer">
            <X className="size-6" aria-hidden="true" />
          </button>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            {current && (
              <motion.figure
                key={index}
                custom={dir}
                initial={reduce ? false : { opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.25 }}
                className="flex max-w-full flex-col items-center"
              >
                <Tile item={current} large />
                <figcaption className="mt-4 text-center text-white">
                  <span className="block font-heading font-semibold">{current.caption}</span>
                  <span className="text-sm text-white/70">
                    {current.category} · {index! + 1} / {items.length}
                  </span>
                </figcaption>
              </motion.figure>
            )}
          </AnimatePresence>
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-6" aria-label="Previous photo">
                <ChevronLeft className="size-7" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-6" aria-label="Next photo">
                <ChevronRight className="size-7" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
