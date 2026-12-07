/**
 * Site content (CMS-ready). Replace arrays with data from a CMS or database
 * later without touching the components.
 */
import { siteConfig } from "./config";

/* ─────────────── Announcement ticker ─────────────── */
export type TickerPart = { text: string; href?: string; action?: "enquire" };
export type TickerItem = { icon: "flag" | "trophy" | "bell" | "book" | "briefcase" | "atom" | "pencil" | "quiz" | "award" | "star"; parts: TickerPart[] };

export const tickerItems: TickerItem[] = [
  { icon: "flag", parts: [{ text: "DRONACHARYA COACHING CENTER – SINCE 2006", href: "/about" }] },
  { icon: "trophy", parts: [{ text: "100% SUCCESS – YOUR PREPARATION, OUR GUIDANCE" }] },
  { icon: "bell", parts: [{ text: "ADMISSIONS OPEN – ENQUIRE NOW", action: "enquire" }] },
  {
    icon: "book",
    parts: [
      { text: "SSC", href: "/courses#group-ssc" },
      { text: "HSSC", href: "/courses/hssc" },
      { text: "HARYANA CET", href: "/courses/haryana-cet" },
      { text: "DSSSB", href: "/courses/dsssb" },
    ],
  },
  {
    icon: "briefcase",
    parts: [
      { text: "BANKING", href: "/courses#group-banking" },
      { text: "RAILWAY", href: "/courses/railway" },
      { text: "POLICE EXAMINATIONS", href: "/courses#group-police" },
    ],
  },
  {
    icon: "atom",
    parts: [
      { text: "IIT-JEE", href: "/courses#group-engineering" },
      { text: "NEET", href: "/courses/neet" },
      { text: "SCHOOL TUITION", href: "/courses#school-tuition" },
    ],
  },
  { icon: "pencil", parts: [{ text: "DAILY PROBLEM-SOLVING CLASSES", href: "/about#methodology" }] },
  { icon: "quiz", parts: [{ text: "SATURDAY QUIZ COMPETITIONS", href: "/about#methodology" }] },
  { icon: "award", parts: [{ text: "SCHOLARSHIP PROGRAM – SUCCESS IS AWARDED HERE", href: "/scholarships" }] },
  { icon: "star", parts: [{ text: "BUILDING DREAMS, SHAPING CAREERS SINCE 2006" }] },
];

/* ─────────────── Trust strip ─────────────── */
export const trustItems = [
  { icon: "calendar", title: "Since 2006", text: "An established Bahadurgarh institute" },
  { icon: "users", title: "Experienced Faculty", text: "Separate teachers for each subject" },
  { icon: "target", title: "Competitive Exam Prep", text: "SSC, CET, Banking, Railway & more" },
  { icon: "heart", title: "Student-Focused Learning", text: "Doubt-clearing and personal attention" },
  { icon: "award", title: "Scholarship Opportunities", text: "Rewarding hard work and dedication" },
] as const;

/* ─────────────── Why choose us ─────────────── */
export const features = [
  { icon: "graduation", title: "Experienced Faculty", text: "Learn from dedicated teachers with subject-specific expertise." },
  { icon: "pencil", title: "Daily Problem-Solving Classes", text: "Dedicated sessions to strengthen understanding and improve problem-solving ability." },
  { icon: "help", title: "Doubt-Clearing Support", text: "Teachers provide additional assistance to students who need clarification." },
  { icon: "quiz", title: "Saturday Quiz Competitions", text: "Regular quizzes encourage preparation, consistency, and competitive learning." },
  { icon: "award", title: "Scholarship Program", text: "Recognizing student potential and encouraging academic dedication." },
  { icon: "layers", title: "Separate Subject Teachers", text: "Subject-wise teaching for focused academic preparation." },
  { icon: "home", title: "Supportive Learning Environment", text: "A study environment designed to encourage discipline and consistency." },
  { icon: "message", title: "Student Communication", text: "Students receive institute updates through the Dronacharya WhatsApp group." },
] as const;

/* ─────────────── Teaching methodology ─────────────── */
export const methodology = [
  { title: "Concept-Based Learning", text: "Every topic starts with clear fundamentals taught by a subject teacher, so students understand the ‘why’ before the ‘how’." },
  { title: "Regular Practice", text: "Consistent practice turns understanding into skill and builds the speed competitive examinations demand." },
  { title: "Daily Problem Solving", text: "Dedicated problem-solving classes every day help students apply concepts to exam-style questions." },
  { title: "Doubt-Clearing Sessions", text: "Teachers give extra time to students who need clarification — no doubt is left unanswered." },
  { title: "Saturday Quiz Competitions", text: "Weekly quizzes create healthy competition, reveal gaps and keep preparation on track." },
  { title: "Performance Improvement", text: "Feedback from practice and quizzes guides each student’s next steps towards their goal." },
];

/* ─────────────── About highlights ─────────────── */
export const aboutHighlights = [
  "Established in 2006",
  ...(siteConfig.claims.haryanaGovtRegistered ? ["Registered with the Haryana Government"] : []),
  "Expert team for competitive examinations",
  "Separate teachers for different subjects",
  "Daily problem-solving classes",
  "Doubt-clearing support",
  "Saturday quiz competitions",
  "Scholarship opportunities",
];

/* ─────────────── Testimonials (verbatim excerpts from Google reviews) ─────────────── */
export const testimonials = [
  { quote: "Take admission for 100% selection… Best result", source: "Google review excerpt" },
  { quote: "Best place for competitive exams", source: "Google review excerpt" },
  { quote: "Awesome study atmosphere", source: "Google review excerpt" },
];

export const reviewThemes = [
  "Supportive learning environment",
  "Dedicated teachers",
  "Appreciation for academic support",
  "Reported competitive exam achievements",
];

/* ─────────────── Achievers (CMS-ready) ─────────────── */
export interface Achiever {
  name: string;
  photo?: string;
  exam: string;
  selection: string;
  year: number;
  testimonial?: string;
}

/**
 * Publish ONLY verified achievers, with the student's permission.
 * Example entry:
 * { name: "Student Name", photo: "/images/students/student-name.webp", exam: "SSC CGL", selection: "Selected – Post name", year: 2025, testimonial: "…" }
 */
export const achievers: Achiever[] = [];

/** Achievements reported by reviewers (anonymous — no names or photos supplied). */
export const reportedAchievements = [
  {
    exam: "SSC CGL",
    detail: "A student reported their SSC CGL selection in a Google review of the institute.",
  },
  {
    exam: "Delhi Government Job",
    detail: "Another student shared that they secured a Delhi Government job and acknowledged the institute’s teaching support.",
  },
];

/* ─────────────── Gallery (CMS-ready) ─────────────── */
export const galleryCategories = [
  "Institute Exterior",
  "Classrooms",
  "Teaching Sessions",
  "Student Activities",
  "Seminars",
  "Felicitation Events",
  "Achievements",
  "Scholarships",
] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  /** Leave undefined until a real institute photograph is supplied. */
  src?: string;
  width?: number;
  height?: number;
  alt: string;
  category: GalleryCategory;
  caption: string;
}

/**
 * Add real photographs to /public/images/<folder>/ and set `src`.
 * Items without `src` render as clearly-labelled "photo coming soon" slots.
 */
export const galleryItems: GalleryItem[] = [
  { category: "Institute Exterior", caption: "Our corner building under the metro line, near Pillar 844", alt: "Dronacharya Coaching Center building exterior on Railway Road, Bahadurgarh" },
  { category: "Institute Exterior", caption: "Entrance — above A4U Unisex Salon", alt: "Entrance to Dronacharya Coaching Center" },
  { category: "Classrooms", caption: "Classroom", alt: "Classroom at Dronacharya Coaching Center" },
  { category: "Teaching Sessions", caption: "Daily problem-solving class", alt: "Teacher conducting a problem-solving class" },
  { category: "Teaching Sessions", caption: "Doubt-clearing session", alt: "Students in a doubt-clearing session" },
  { category: "Student Activities", caption: "Saturday quiz competition", alt: "Students taking part in a Saturday quiz" },
  { category: "Seminars", caption: "Career guidance seminar", alt: "Seminar at Dronacharya Coaching Center" },
  { category: "Felicitation Events", caption: "Felicitation of achievers", alt: "Felicitation event for successful students" },
  { category: "Achievements", caption: "Student selections", alt: "Student achievement and selection photographs" },
  { category: "Scholarships", caption: "Scholarship prize distribution", alt: "Scholarship prizes being awarded to students" },
];

/* ─────────────── Faculty (CMS-ready) ─────────────── */
export interface FacultyMember {
  name: string;
  photo?: string;
  subject: string;
  qualifications?: string;
  experience?: string;
}
/** Publish only details supplied and approved by the institute. */
export const faculty: FacultyMember[] = [];

/** Subject areas implied by the courses offered. */
export const subjectAreas = [
  "Mathematics & Quantitative Aptitude",
  "Reasoning",
  "English",
  "Hindi",
  "General Studies & General Awareness",
  "Physics",
  "Chemistry",
  "Biology",
];

/* ─────────────── FAQ ─────────────── */
export const faqs = [
  {
    q: "Which competitive examinations are covered?",
    a: "Our courses cover SSC (CGL, CHSL and other SSC examinations), HSSC, Haryana CET, DSSSB, Banking (Clerk and PO), Railway, Delhi Police, Haryana Police, KVS, CTET, HTET, HCS and Defence (NDA, Army, Agniveer and Air Force). We also offer IIT-JEE, NEET, school entrance and nursing entrance preparation.",
  },
  {
    q: "Do you provide tuition for Classes 6–12?",
    a: "Yes. We offer all-subject tuition for Classes 6–8, Science and Mathematics for Classes 9–10, and Science for Classes 11–12.",
  },
  {
    q: "Are daily problem-solving classes available?",
    a: "Yes. Daily problem-solving classes are part of our teaching approach, helping students apply concepts to exam-style questions.",
  },
  {
    q: "Do you conduct Saturday quizzes?",
    a: "Yes. Saturday quiz competitions encourage regular preparation, consistency and healthy competition.",
  },
  {
    q: "Does the institute offer scholarships?",
    a: "Yes, the institute runs a Scholarship Program that recognises student dedication. For current eligibility and details, please contact the institute or send a scholarship enquiry.",
  },
  {
    q: "How can I enquire about admission?",
    a: "Fill in the admission enquiry form on this website — it prepares a WhatsApp message with your details, which you simply send. You can also call us on +91 99963 62780 or visit the institute.",
  },
  {
    q: "Where is the institute located?",
    a: `${siteConfig.address.full}. We are in the corner building under the metro line near Metro Pillar 844, above A4U Unisex Salon, close to Bahadurgarh Railway Station.`,
  },
  {
    q: "What are the institute's working hours?",
    a: "Monday to Saturday, 8:00 AM – 7:00 PM. The institute is closed on Sundays.",
  },
  {
    q: "How can I contact the institute?",
    a: "Call or WhatsApp us on +91 99963 62780, use the enquiry form on this website, or visit us during working hours.",
  },
  {
    q: "Which nursing courses are available?",
    a: "ANM and GNM entrance preparation is available. B.Sc Nursing and M.Sc Nursing preparation is awaiting confirmation — please contact the institute to check current availability.",
  },
];
