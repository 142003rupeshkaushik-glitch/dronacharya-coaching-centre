/** Shared class names for buttons so every CTA looks consistent. */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-heading font-semibold tracking-wide transition-all duration-200 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 select-none";

export const btn = {
  primary: `${base} bg-brand-red text-white shadow-[0_10px_24px_-10px_rgb(181_18_27/0.7)] hover:bg-brand-dark hover:-translate-y-0.5 active:translate-y-0`,
  secondary: `${base} border-2 border-brand/15 bg-white text-brand-dark hover:border-brand hover:text-brand hover:-translate-y-0.5`,
  whatsapp: `${base} bg-whatsapp-dark text-white hover:bg-[#0b6633] hover:-translate-y-0.5 shadow-[0_10px_24px_-12px_rgb(18_140_74/0.8)]`,
  light: `${base} bg-white text-brand-dark hover:bg-accent-light hover:-translate-y-0.5`,
  outlineLight: `${base} border-2 border-white/40 text-white hover:border-white hover:bg-white/10`,
  ghost: `${base} text-brand hover:bg-accent-light`,
};

export const size = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-[15px]",
};

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
