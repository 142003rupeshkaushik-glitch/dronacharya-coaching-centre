"use client";

import { useEffect, useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check, ClipboardCopy, Loader2, Lock, Phone, RotateCcw, Send } from "lucide-react";
import { classOptions, contactTimeOptions, emptyEnquiry, enquirySchema, qualificationOptions, type EnquiryValues } from "@/lib/validation";
import { courseOptions, courses } from "@/lib/courses";
import { formatEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/config";
import { btn, cx, size } from "@/lib/ui";
import { WhatsAppIcon } from "@/components/ui/Icons";

interface Props {
  defaultCourse?: string;
  /** "card" adds its own white card styling; "plain" for use inside the modal. */
  variant?: "card" | "plain";
}

type Result = { url: string; message: string; opened: boolean };

const fieldBase =
  "block w-full rounded-xl border bg-white px-4 text-[15px] text-ink placeholder:text-muted/70 transition focus:outline-none focus:ring-4 h-12";
const fieldOk = "border-line focus:border-brand focus:ring-brand/10";
const fieldErr = "border-brand-red/70 bg-[#fffafa] focus:border-brand-red focus:ring-brand-red/10";

export function EnquiryForm({ defaultCourse = "", variant = "card" }: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { ...emptyEnquiry, course: defaultCourse },
    mode: "onTouched",
  });

  useEffect(() => {
    if (defaultCourse) setValue("course", defaultCourse);
  }, [defaultCourse, setValue]);

  const course = useWatch({ control, name: "course" });
  const selected = courses.find((c) => c.name === course);
  const isTuition = selected?.category === "school-tuition";
  const isSchoolEntrance = selected?.category === "school-entrance";
  const messageLength = (useWatch({ control, name: "message" }) || "").length;

  const onSubmit = (values: EnquiryValues) => {
    const message = formatEnquiryMessage(values);
    const url = whatsappUrl(message);
    // Must stay synchronous with the click so browsers don't block the new tab.
    let opened = false;
    try {
      const w = window.open(url, "_blank");
      if (w) {
        w.opener = null;
        opened = true;
      }
    } catch {
      opened = false;
    }
    setCopied(false);
    setResult({ url, message, opened });
  };

  const onInvalid = () => {
    const first = Object.keys(errors)[0] as keyof EnquiryValues | undefined;
    if (first) setFocus(first);
  };

  const copyDetails = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.message);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = result.message;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const wrapper = variant === "card" ? "rounded-3xl bg-white p-5 shadow-lift ring-1 ring-line sm:p-8" : "";

  /* ─────────── Ready-to-send state ─────────── */
  if (result) {
    return (
      <div className={wrapper} role="status" aria-live="polite">
        <div className="flex items-start gap-3 rounded-2xl bg-[#ecfdf3] p-4 ring-1 ring-[#25d366]/30">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-whatsapp-dark text-white">
            <WhatsAppIcon className="size-5" />
          </span>
          <div>
            <p className="font-heading text-[17px] font-bold text-[#0b5c31]">
              {result.opened ? "Your WhatsApp message is ready." : "WhatsApp did not open automatically."}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#14532d]">
              {result.opened ? (
                <>Please press <strong>SEND</strong> in WhatsApp to complete your enquiry.</>
              ) : (
                <>Tap <strong>Open WhatsApp</strong> below, then press <strong>SEND</strong> to complete your enquiry — or call us directly.</>
              )}
            </p>
          </div>
        </div>

        <ol className="mt-5 grid gap-2 text-sm text-muted sm:grid-cols-3">
          {["Review your details in WhatsApp", "Press SEND", "Our team will get back to you"].map((s, i) => (
            <li key={s} className="flex items-center gap-2 rounded-xl bg-soft px-3 py-2.5 ring-1 ring-line">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-[11px] font-bold text-white">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <a href={result.url} target="_blank" rel="noopener noreferrer" className={cx(btn.whatsapp, size.md, "w-full")}>
            {result.opened ? <RotateCcw className="size-4" aria-hidden="true" /> : <WhatsAppIcon className="size-5" />}
            {result.opened ? "Try WhatsApp Again" : "Open WhatsApp"}
          </a>
          <a href={`tel:${siteConfig.phone.tel}`} className={cx(btn.primary, size.md, "w-full")}>
            <Phone className="size-4" aria-hidden="true" /> Call Institute
          </a>
          <button type="button" onClick={copyDetails} className={cx(btn.secondary, size.md, "w-full")}>
            {copied ? <Check className="size-4" aria-hidden="true" /> : <ClipboardCopy className="size-4" aria-hidden="true" />}
            {copied ? "Copied!" : "Copy Enquiry Details"}
          </button>
          <button type="button" onClick={() => setResult(null)} className={cx(btn.ghost, size.md, "w-full")}>
            <ArrowLeft className="size-4" aria-hidden="true" /> Edit Details
          </button>
        </div>

        <details className="group mt-5 rounded-xl bg-soft ring-1 ring-line">
          <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-brand-dark marker:hidden">
            Preview your enquiry message <span className="text-muted group-open:hidden">(tap to view)</span>
          </summary>
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words border-t border-line px-4 py-3 font-sans text-[13px] leading-relaxed text-ink">
            {result.message}
          </pre>
        </details>
      </div>
    );
  }

  /* ─────────── Form ─────────── */
  const err = (name: keyof EnquiryValues) =>
    errors[name] ? (
      <p id={id(`${name}-err`)} className="mt-1.5 text-[13px] font-medium text-brand-red">
        {String(errors[name]?.message)}
      </p>
    ) : null;

  const a11y = (name: keyof EnquiryValues) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-err`) : undefined,
    className: cx(fieldBase, errors[name] ? fieldErr : fieldOk),
  });

  const label = (name: keyof EnquiryValues, children: React.ReactNode, required = false) => (
    <label htmlFor={id(name)} className="mb-1.5 block text-[13.5px] font-semibold text-ink">
      {children}
      {required ? (
        <span className="ml-0.5 text-brand-red" aria-hidden="true">*</span>
      ) : (
        <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>
      )}
    </label>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className={wrapper} aria-label="Admission enquiry form">
      <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <div>
          {label("studentName", <>Student Full Name</>, true)}
          <input {...register("studentName")} {...a11y("studentName")} autoComplete="name" placeholder="e.g. Rahul Sharma" aria-required="true" />
          {err("studentName")}
        </div>
        <div>
          {label("guardianName", <>Father&apos;s / Guardian&apos;s Name</>)}
          <input {...register("guardianName")} {...a11y("guardianName")} autoComplete="off" placeholder="Father / guardian name" />
          {err("guardianName")}
        </div>
        <div>
          {label("mobile", <>Mobile Number</>, true)}
          <input {...register("mobile")} {...a11y("mobile")} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" aria-required="true" maxLength={16} />
          {err("mobile")}
        </div>
        <div>
          {label("whatsapp", <>WhatsApp Number</>)}
          <input {...register("whatsapp")} {...a11y("whatsapp")} type="tel" inputMode="tel" placeholder="If different from mobile" maxLength={16} />
          {err("whatsapp")}
        </div>
        <div className="sm:col-span-2">
          {label("email", <>Email Address</>)}
          <input {...register("email")} {...a11y("email")} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          {label("course", <>Interested Course</>, true)}
          <select {...register("course")} {...a11y("course")} aria-required="true">
            <option value="">Select a course…</option>
            {courseOptions.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                    {courses.find((c) => c.name === o)?.status === "verify" ? " (availability to be confirmed)" : ""}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {err("course")}
          {selected?.status === "verify" && (
            <p className="mt-1.5 text-[13px] text-accent-ink">Availability of this course is awaiting confirmation — our team will let you know.</p>
          )}
        </div>
        <div>
          {label("classOrExam", <>{isTuition || isSchoolEntrance ? "Current Class" : "Class / Examination"}</>)}
          {isTuition || isSchoolEntrance ? (
            <select {...register("classOrExam")} {...a11y("classOrExam")}>
              <option value="">Select class…</option>
              {(isSchoolEntrance ? ["Class 3", "Class 4", "Class 5", ...classOptions] : classOptions).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          ) : (
            <input {...register("classOrExam")} {...a11y("classOrExam")} placeholder="e.g. SSC CGL 2027 / Class 12" />
          )}
          {err("classOrExam")}
        </div>
        <div>
          {label("qualification", <>Current Educational Qualification</>)}
          <select {...register("qualification")} {...a11y("qualification")}>
            <option value="">Select qualification…</option>
            {qualificationOptions.map((q) => (
              <option key={q} value={q}>{q}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          {label("contactTime", <>Preferred Contact Time</>)}
          <select {...register("contactTime")} {...a11y("contactTime")}>
            <option value="">Select a time…</option>
            {contactTimeOptions.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          {label("message", <>Additional Message</>)}
          <textarea
            {...register("message")}
            {...a11y("message")}
            rows={3}
            maxLength={500}
            placeholder="Tell us about your goals or any questions"
            className={cx(fieldBase, "h-auto py-3", errors.message ? fieldErr : fieldOk)}
          />
          <div className="mt-1 flex justify-between">
            {err("message")}
            <span className="ml-auto text-xs text-muted" aria-live="polite">{messageLength}/500</span>
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("consent")} className="flex cursor-pointer items-start gap-3 rounded-xl bg-soft p-3.5 ring-1 ring-line">
            <input
              type="checkbox"
              {...register("consent")}
              id={id("consent")}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? id("consent-err") : undefined}
              aria-required="true"
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[#b5121b]"
            />
            <span className="text-[13.5px] leading-relaxed text-ink">
              I agree that Dronacharya Coaching Center may contact me about my enquiry by phone or WhatsApp, as described in the{" "}
              <a href="/privacy-policy" target="_blank" className="font-semibold text-brand underline underline-offset-2">Privacy Policy</a>.
              <span className="text-brand-red" aria-hidden="true"> *</span>
            </span>
          </label>
          {err("consent")}
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className={cx(btn.whatsapp, size.lg, "mt-6 w-full text-base")}>
        {isSubmitting ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <WhatsAppIcon className="size-5" />}
        {isSubmitting ? "Preparing your message…" : "SUBMIT ENQUIRY ON WHATSAPP"}
        {!isSubmitting && <Send className="size-4" aria-hidden="true" />}
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <Lock className="size-3.5" aria-hidden="true" />
        Your details open in WhatsApp for you to review — nothing is sent until you press Send.
      </p>
    </form>
  );
}
