"use client";

import { useEnquiry } from "./EnquiryProvider";
import { btn, cx, size as sizes } from "@/lib/ui";

interface Props {
  course?: string;
  children: React.ReactNode;
  variant?: keyof typeof btn;
  size?: keyof typeof sizes;
  className?: string;
  /** "dialog" always opens the modal; "scroll" prefers the on-page form. */
  mode?: "dialog" | "scroll";
}

export function EnquiryButton({ course, children, variant = "primary", size = "md", className, mode = "dialog" }: Props) {
  const { openEnquiry, goToEnquiry } = useEnquiry();
  return (
    <button
      type="button"
      onClick={() => (mode === "scroll" ? goToEnquiry(course) : openEnquiry(course))}
      className={cx(btn[variant], sizes[size], className)}
      aria-haspopup={mode === "dialog" ? "dialog" : undefined}
    >
      {children}
    </button>
  );
}
