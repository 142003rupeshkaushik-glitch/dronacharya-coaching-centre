"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { categories, courses, type CategoryId } from "@/lib/courses";
import { CourseCard } from "./CourseCard";
import { cx } from "@/lib/ui";

type Tab = CategoryId | "all";

export function CourseExplorer({ initial = "government", limit }: { initial?: Tab; limit?: number }) {
  const [tab, setTabState] = useState<Tab>(initial);
  const [showAll, setShowAll] = useState(false);
  const setTab = (t: Tab) => {
    setTabState(t);
    setShowAll(false);
  };
  const reduce = useReducedMotion();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs: { id: Tab; label: string; count: number }[] = [
    ...categories.map((c) => ({ id: c.id as Tab, label: c.shortLabel, count: courses.filter((x) => x.category === c.id).length })),
    { id: "all", label: "All Courses", count: courses.length },
  ];
  const full = tab === "all" ? courses : courses.filter((c) => c.category === tab);
  const list = limit && !showAll ? full.slice(0, limit) : full;
  const active = categories.find((c) => c.id === tab);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = tabs.length - 1;
    if (n >= 0) {
      e.preventDefault();
      setTab(tabs[n].id);
      tabsRef.current[n]?.focus();
    }
  };

  return (
    <div>
      <div className="-mx-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Course categories" className="mx-auto flex w-max gap-2 rounded-full bg-soft p-1.5 ring-1 ring-line">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="course-panel"
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cx(
                "relative whitespace-nowrap rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-colors sm:px-5",
                tab === t.id ? "text-white" : "text-ink/75 hover:text-brand",
              )}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="course-tab-pill"
                  className="absolute inset-0 rounded-full bg-brand-gradient shadow-[0_8px_18px_-8px_rgb(161_15_23/0.8)]"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">
                {t.label} <span className={cx("ml-1 text-[11px]", tab === t.id ? "text-white/80" : "text-muted")}>{t.count}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && <p className="mx-auto mt-5 max-w-2xl text-center text-[15px] text-muted">{active.description}</p>}

      <div id="course-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {list.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </motion.div>
        </AnimatePresence>
        {limit && full.length > limit && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              aria-controls="course-panel"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent-light px-6 font-heading text-[13.5px] font-semibold text-brand-dark ring-1 ring-accent/40 transition hover:bg-accent/20"
            >
              {showAll ? "Show fewer courses" : `Show all ${full.length} ${tab === "all" ? "" : (active?.shortLabel ?? "") + " "}courses`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
