import { siteConfig } from "./config";
import type { EnquiryValues } from "./validation";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Dronacharya Coaching Center! I would like to know more about admission and available courses. Please guide me.";

/** Builds an official WhatsApp Click-to-Chat URL with a URL-encoded message. */
export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${siteConfig.phone.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function courseWhatsappMessage(courseName: string) {
  return `Hello Dronacharya Coaching Center! I would like to know more about the ${courseName} course and the admission process. Please guide me.`;
}

/** Removes control characters and excess whitespace from user input. */
export function clean(value: string | undefined | null, max = 500) {
  if (!value) return "";
  return value
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

const orNA = (v: string) => (v ? v : "Not provided");

/** Formats a validated enquiry into the institute's WhatsApp message format. */
export function formatEnquiryMessage(v: EnquiryValues) {
  return [
    "NEW ADMISSION ENQUIRY",
    "DRONACHARYA COACHING CENTER",
    "",
    `Student Name: ${clean(v.studentName, 80)}`,
    `Father/Guardian Name: ${orNA(clean(v.guardianName, 80))}`,
    `Mobile Number: ${clean(v.mobile, 20)}`,
    `WhatsApp Number: ${orNA(clean(v.whatsapp, 20))}`,
    `Email: ${orNA(clean(v.email, 120))}`,
    `Interested Course: ${clean(v.course, 80)}`,
    `Class/Examination: ${orNA(clean(v.classOrExam, 80))}`,
    `Current Qualification: ${orNA(clean(v.qualification, 80))}`,
    `Preferred Contact Time: ${orNA(clean(v.contactTime, 60))}`,
    `Student Message: ${orNA(clean(v.message, 500))}`,
    "",
    "Source: Official Website",
  ].join("\n");
}
