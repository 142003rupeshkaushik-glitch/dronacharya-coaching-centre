import { z } from "zod";

/** Normalises Indian mobile numbers: strips spaces, dashes, +91 / 91 / 0 prefix. */
export function normalizeIndianMobile(raw: string) {
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const isIndianMobile = (raw: string) => /^[6-9]\d{9}$/.test(normalizeIndianMobile(raw));

export const qualificationOptions = [
  "Studying in Class 5 or below",
  "Studying in Classes 6–8",
  "Studying in Classes 9–10",
  "Studying in Classes 11–12",
  "Class 10 pass",
  "Class 12 pass",
  "Graduation (pursuing)",
  "Graduate",
  "Post-graduate",
  "Other",
];

export const contactTimeOptions = [
  "Morning (8 AM – 11 AM)",
  "Afternoon (11 AM – 3 PM)",
  "Evening (3 PM – 7 PM)",
  "Any time (Mon–Sat)",
];

export const classOptions = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];

export const enquirySchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(2, "Please enter the student's full name.")
    .max(80, "Name is too long.")
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Please use letters only."),
  guardianName: z
    .string()
    .trim()
    .max(80, "Name is too long.")
    .regex(/^[\p{L}\p{M} .'-]*$/u, "Please use letters only.")
    .optional()
    .or(z.literal("")),
  mobile: z
    .string()
    .trim()
    .min(1, "Mobile number is required.")
    .refine(isIndianMobile, "Enter a valid 10-digit Indian mobile number."),
  whatsapp: z
    .string()
    .trim()
    .refine((v) => v === "" || isIndianMobile(v), "Enter a valid 10-digit WhatsApp number.")
    .optional(),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address.")]).optional(),
  course: z.string().min(1, "Please select a course."),
  classOrExam: z.string().trim().max(80, "Too long.").optional(),
  qualification: z.string().optional(),
  contactTime: z.string().optional(),
  message: z.string().max(500, "Please keep your message under 500 characters.").optional(),
  consent: z.boolean().refine((v) => v === true, "Please accept the privacy consent to continue."),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;

export const emptyEnquiry: EnquiryValues = {
  studentName: "",
  guardianName: "",
  mobile: "",
  whatsapp: "",
  email: "",
  course: "",
  classOrExam: "",
  qualification: "",
  contactTime: "",
  message: "",
  consent: false,
};
