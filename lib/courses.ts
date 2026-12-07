/**
 * Course catalogue. Descriptions explain what each examination/class is and who
 * it suits. Fees, duration, batch timings and syllabus are intentionally NOT
 * listed — they have not been supplied and must come from the institute.
 *
 * status:
 *  - "offered": confirmed in supplied material.
 *  - "verify":  listed in supplied material but availability must be confirmed
 *               by the institute. Shown with a clear "please confirm" badge.
 */

export type CourseStatus = "offered" | "verify";

export type CategoryId =
  | "government"
  | "school-tuition"
  | "engineering-medical"
  | "school-entrance"
  | "nursing";

export type IconKey =
  | "ssc"
  | "haryana"
  | "dsssb"
  | "bank"
  | "railway"
  | "police"
  | "kvs"
  | "teaching"
  | "civil"
  | "defence"
  | "airforce"
  | "agniveer"
  | "junior"
  | "secondary"
  | "senior"
  | "engineering"
  | "medical"
  | "school"
  | "sports"
  | "nursing";

export interface Course {
  slug: string;
  name: string;
  category: CategoryId;
  /** Sub-group used for grouping (e.g. "SSC", "Banking"). */
  group: string;
  icon: IconKey;
  status: CourseStatus;
  short: string;
  overview: string;
  audience: string[];
  /** Words used in page titles / meta descriptions. */
  keywords: string[];
}

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
  letter: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "government",
    label: "Government Job & Competitive Examinations",
    shortLabel: "Government Exams",
    letter: "A",
    description:
      "Preparation for central, Delhi and Haryana government recruitment examinations — SSC, HSSC, Haryana CET, DSSSB, Banking, Railway, Police, KVS, teaching eligibility, HCS and Defence.",
  },
  {
    id: "school-tuition",
    label: "School Tuition",
    shortLabel: "School Tuition",
    letter: "B",
    description:
      "Class-wise tuition for Classes 6 to 12 with separate subject teachers, regular practice and doubt-clearing support.",
  },
  {
    id: "engineering-medical",
    label: "Engineering & Medical Entrance",
    shortLabel: "JEE & NEET",
    letter: "C",
    description:
      "Entrance preparation for engineering (IIT-JEE Main and Advanced) and medical (NEET and AIIMS-related) aspirants.",
  },
  {
    id: "school-entrance",
    label: "School Entrance Examinations",
    shortLabel: "School Entrance",
    letter: "D",
    description:
      "Guidance for young students preparing for admission tests of Army Public School, Jawahar Navodaya Vidyalaya, Motilal Nehru School of Sports, Kendriya Vidyalaya and Sainik School.",
  },
  {
    id: "nursing",
    label: "Nursing Entrance",
    shortLabel: "Nursing",
    letter: "E",
    description:
      "Preparation support for nursing aspirants — ANM and GNM, with B.Sc and M.Sc Nursing subject to confirmation.",
  },
];

export const courses: Course[] = [
  // ───────────── CATEGORY A — GOVERNMENT & COMPETITIVE ─────────────
  {
    slug: "ssc-cgl",
    name: "SSC CGL",
    category: "government",
    group: "SSC",
    icon: "ssc",
    status: "offered",
    short: "Staff Selection Commission – Combined Graduate Level examination preparation.",
    overview:
      "The SSC Combined Graduate Level (CGL) examination recruits graduates to a wide range of central government posts. Our preparation focuses on building concepts, regular practice and exam-oriented problem solving across the subjects tested.",
    audience: ["Graduates and final-year students", "Aspirants targeting central government posts"],
    keywords: ["SSC CGL coaching", "SSC coaching Bahadurgarh"],
  },
  {
    slug: "ssc-chsl",
    name: "SSC CHSL",
    category: "government",
    group: "SSC",
    icon: "ssc",
    status: "offered",
    short: "Staff Selection Commission – Combined Higher Secondary Level examination preparation.",
    overview:
      "The SSC Combined Higher Secondary Level (CHSL) examination is for candidates who have passed Class 12 and are aiming for central government posts. Classes emphasise fundamentals, speed and accuracy through daily practice.",
    audience: ["Students who have passed Class 12", "Aspirants for central government clerical-level posts"],
    keywords: ["SSC CHSL coaching", "SSC coaching Bahadurgarh"],
  },
  {
    slug: "ssc-other-exams",
    name: "Other SSC Examinations",
    category: "government",
    group: "SSC",
    icon: "ssc",
    status: "offered",
    short: "Preparation support for other Staff Selection Commission recruitment examinations.",
    overview:
      "Beyond CGL and CHSL, the Staff Selection Commission conducts several other recruitment examinations. Contact the institute to discuss which SSC examination you are targeting and how our classes can support your preparation.",
    audience: ["Aspirants preparing for any SSC recruitment examination"],
    keywords: ["SSC exam coaching", "SSC preparation Bahadurgarh"],
  },
  {
    slug: "hssc",
    name: "HSSC",
    category: "government",
    group: "Haryana Government",
    icon: "haryana",
    status: "offered",
    short: "Haryana Staff Selection Commission recruitment examination preparation.",
    overview:
      "The Haryana Staff Selection Commission (HSSC) recruits candidates to Haryana Government posts. Our classes help Haryana aspirants build a strong foundation with regular practice and quizzes.",
    audience: ["Haryana government job aspirants"],
    keywords: ["HSSC coaching", "HSSC coaching Bahadurgarh"],
  },
  {
    slug: "haryana-cet",
    name: "Haryana CET",
    category: "government",
    group: "Haryana Government",
    icon: "haryana",
    status: "offered",
    short: "Haryana Common Eligibility Test preparation for Haryana Government jobs.",
    overview:
      "The Haryana Common Eligibility Test (CET) is an important step towards many Haryana Government recruitments. Our preparation combines concept-based teaching, daily problem solving and Saturday quizzes.",
    audience: ["Haryana government job aspirants", "Students planning for Group C / D recruitment"],
    keywords: ["Haryana CET coaching", "CET coaching Bahadurgarh"],
  },
  {
    slug: "dsssb",
    name: "DSSSB",
    category: "government",
    group: "DSSSB",
    icon: "dsssb",
    status: "offered",
    short: "Delhi Subordinate Services Selection Board examination preparation.",
    overview:
      "The Delhi Subordinate Services Selection Board (DSSSB) conducts recruitment examinations for various Delhi Government posts. Being close to Delhi, many Bahadurgarh students prepare for DSSSB alongside other examinations.",
    audience: ["Aspirants for Delhi Government posts", "Teaching and non-teaching post aspirants"],
    keywords: ["DSSSB coaching", "DSSSB coaching Bahadurgarh"],
  },
  {
    slug: "bank-clerk",
    name: "Banking Clerk",
    category: "government",
    group: "Banking",
    icon: "bank",
    status: "offered",
    short: "Preparation for bank clerical recruitment examinations.",
    overview:
      "Banking clerk examinations reward speed, accuracy and consistent practice. Our classes focus on concept clarity, problem-solving technique and regular tests to help you improve steadily.",
    audience: ["Graduates and final-year students", "Aspirants targeting a career in banking"],
    keywords: ["bank clerk coaching", "banking coaching Bahadurgarh"],
  },
  {
    slug: "bank-po",
    name: "Banking PO",
    category: "government",
    group: "Banking",
    icon: "bank",
    status: "offered",
    short: "Preparation for bank Probationary Officer recruitment examinations.",
    overview:
      "Probationary Officer (PO) examinations are a gateway to officer-level roles in banks. Preparation centres on strong fundamentals, daily problem solving and performance improvement through quizzes.",
    audience: ["Graduates and final-year students", "Aspirants targeting officer roles in banks"],
    keywords: ["bank PO coaching", "banking coaching Bahadurgarh"],
  },
  {
    slug: "railway",
    name: "Railway Examinations",
    category: "government",
    group: "Railway",
    icon: "railway",
    status: "offered",
    short: "Preparation for railway recruitment examinations.",
    overview:
      "Railway recruitment examinations attract a large number of aspirants every cycle. Our classes help students prepare with clear concepts, regular practice and doubt-clearing support.",
    audience: ["Class 10 / 12 pass students and graduates", "Railway job aspirants"],
    keywords: ["railway exam coaching", "railway coaching Bahadurgarh"],
  },
  {
    slug: "delhi-police",
    name: "Delhi Police",
    category: "government",
    group: "Police",
    icon: "police",
    status: "offered",
    short: "Written examination preparation for Delhi Police recruitment.",
    overview:
      "Delhi Police recruitment draws many aspirants from Bahadurgarh and nearby areas. Our classes support preparation for the written examination through regular practice and quizzes.",
    audience: ["Aspirants for Delhi Police recruitment"],
    keywords: ["Delhi Police coaching", "police exam coaching Bahadurgarh"],
  },
  {
    slug: "haryana-police",
    name: "Haryana Police",
    category: "government",
    group: "Police",
    icon: "police",
    status: "offered",
    short: "Written examination preparation for Haryana Police recruitment.",
    overview:
      "Our Haryana Police preparation helps aspirants strengthen the subjects tested in the written examination, with daily problem-solving classes and Saturday quizzes.",
    audience: ["Aspirants for Haryana Police recruitment"],
    keywords: ["Haryana Police coaching", "police exam coaching Bahadurgarh"],
  },
  {
    slug: "kvs-recruitment",
    name: "KVS Recruitment",
    category: "government",
    group: "KVS",
    icon: "kvs",
    status: "offered",
    short: "Kendriya Vidyalaya Sangathan recruitment examination preparation.",
    overview:
      "Kendriya Vidyalaya Sangathan (KVS) conducts recruitment examinations for teaching and non-teaching posts. Contact the institute to discuss the specific KVS post you are preparing for.",
    audience: ["Aspirants for KVS teaching and non-teaching posts"],
    keywords: ["KVS recruitment coaching", "KVS coaching Bahadurgarh"],
  },
  {
    slug: "ctet",
    name: "CTET",
    category: "government",
    group: "Teaching",
    icon: "teaching",
    status: "offered",
    short: "Central Teacher Eligibility Test preparation.",
    overview:
      "The Central Teacher Eligibility Test (CTET) is an eligibility examination for teaching positions. Our classes support aspiring teachers with concept-based learning and regular practice.",
    audience: ["Aspiring school teachers", "B.Ed / D.El.Ed students and graduates"],
    keywords: ["CTET coaching", "CTET coaching Bahadurgarh"],
  },
  {
    slug: "htet",
    name: "HTET",
    category: "government",
    group: "Teaching",
    icon: "teaching",
    status: "offered",
    short: "Haryana Teacher Eligibility Test preparation.",
    overview:
      "The Haryana Teacher Eligibility Test (HTET) is required for teaching positions in Haryana. Preparation includes concept clarity, practice and regular assessment through quizzes.",
    audience: ["Aspiring teachers in Haryana", "B.Ed / D.El.Ed students and graduates"],
    keywords: ["HTET coaching", "HTET coaching Bahadurgarh"],
  },
  {
    slug: "hcs",
    name: "HCS – Haryana Civil Services",
    category: "government",
    group: "Civil Services",
    icon: "civil",
    status: "offered",
    short: "Haryana Civil Services examination preparation.",
    overview:
      "The Haryana Civil Services (HCS) examination is one of the most prestigious state-level examinations. Contact the institute to discuss the guidance available for your stage of preparation.",
    audience: ["Graduates aspiring to Haryana Civil Services"],
    keywords: ["HCS coaching", "HCS coaching Bahadurgarh"],
  },
  {
    slug: "nda",
    name: "NDA",
    category: "government",
    group: "Defence",
    icon: "defence",
    status: "offered",
    short: "National Defence Academy written examination preparation.",
    overview:
      "The National Defence Academy (NDA) examination is the entry point to officer training for young aspirants. Our classes help build strong fundamentals for the written examination.",
    audience: ["Class 11, 12 and recently passed students aspiring to join the Armed Forces"],
    keywords: ["NDA coaching", "defence coaching Bahadurgarh"],
  },
  {
    slug: "army",
    name: "Army",
    category: "government",
    group: "Defence",
    icon: "defence",
    status: "offered",
    short: "Written examination preparation for Army recruitment.",
    overview:
      "Preparation support for the written component of Army recruitment, with regular practice and doubt-clearing support to build confidence.",
    audience: ["Aspirants for Army recruitment"],
    keywords: ["Army exam coaching", "defence coaching Bahadurgarh"],
  },
  {
    slug: "agniveer",
    name: "Agniveer",
    category: "government",
    group: "Defence",
    icon: "agniveer",
    status: "offered",
    short: "Written examination preparation for Agniveer recruitment.",
    overview:
      "Agniveer recruitment includes a written examination. Our classes help aspirants prepare through concept-based learning, daily problem solving and regular quizzes.",
    audience: ["Young aspirants for Agniveer recruitment"],
    keywords: ["Agniveer coaching", "defence coaching Bahadurgarh"],
  },
  {
    slug: "air-force",
    name: "Air Force",
    category: "government",
    group: "Defence",
    icon: "airforce",
    status: "offered",
    short: "Written examination preparation for Air Force recruitment.",
    overview:
      "Preparation support for Air Force recruitment written examinations, built on strong fundamentals and regular practice.",
    audience: ["Aspirants for Air Force recruitment"],
    keywords: ["Air Force exam coaching", "defence coaching Bahadurgarh"],
  },

  // ───────────── CATEGORY B — SCHOOL TUITION ─────────────
  {
    slug: "tuition-class-6-8",
    name: "Classes 6–8 · All Subjects",
    category: "school-tuition",
    group: "Classes 6–8",
    icon: "junior",
    status: "offered",
    short: "All-subject tuition for Classes 6, 7 and 8.",
    overview:
      "Strong foundations are built in the middle-school years. Our Classes 6–8 tuition covers all subjects with separate subject teachers, regular practice and doubt-clearing support.",
    audience: ["Students of Classes 6, 7 and 8"],
    keywords: ["tuition classes Bahadurgarh", "Class 6 7 8 tuition"],
  },
  {
    slug: "tuition-class-9-10",
    name: "Classes 9–10 · Science & Mathematics",
    category: "school-tuition",
    group: "Classes 9–10",
    icon: "secondary",
    status: "offered",
    short: "Science and Mathematics tuition for Classes 9 and 10.",
    overview:
      "Classes 9 and 10 lay the groundwork for board examinations and future streams. Our tuition focuses on Science and Mathematics with concept-based teaching and daily problem solving.",
    audience: ["Students of Classes 9 and 10"],
    keywords: ["Class 10 tuition Bahadurgarh", "Science Maths tuition"],
  },
  {
    slug: "tuition-class-11-12-science",
    name: "Classes 11–12 · Science",
    category: "school-tuition",
    group: "Classes 11–12",
    icon: "senior",
    status: "offered",
    short: "Science stream tuition for Classes 11 and 12.",
    overview:
      "Senior secondary Science requires depth and regular practice. Our Classes 11–12 Science tuition provides subject-wise teaching, problem-solving sessions and doubt-clearing support.",
    audience: ["Science stream students of Classes 11 and 12"],
    keywords: ["Class 12 science tuition Bahadurgarh", "Class 11 tuition"],
  },

  // ───────────── CATEGORY C — ENGINEERING & MEDICAL ─────────────
  {
    slug: "iit-jee-main",
    name: "IIT-JEE Main",
    category: "engineering-medical",
    group: "Engineering",
    icon: "engineering",
    status: "offered",
    short: "Joint Entrance Examination (Main) preparation for engineering aspirants.",
    overview:
      "JEE Main is the gateway to many engineering institutes in India. Preparation emphasises strong concepts and extensive problem solving.",
    audience: ["Class 11 and 12 Science (PCM) students", "Engineering aspirants"],
    keywords: ["JEE coaching Bahadurgarh", "IIT JEE Main coaching"],
  },
  {
    slug: "iit-jee-advanced",
    name: "IIT-JEE Advanced",
    category: "engineering-medical",
    group: "Engineering",
    icon: "engineering",
    status: "offered",
    short: "Joint Entrance Examination (Advanced) preparation for IIT aspirants.",
    overview:
      "JEE Advanced demands deep conceptual understanding and advanced problem-solving ability. Our classes focus on rigorous practice and doubt-clearing support.",
    audience: ["JEE Main qualifiers and serious IIT aspirants"],
    keywords: ["JEE Advanced coaching", "IIT coaching Bahadurgarh"],
  },
  {
    slug: "neet",
    name: "NEET",
    category: "engineering-medical",
    group: "Medical",
    icon: "medical",
    status: "offered",
    short: "National Eligibility cum Entrance Test preparation for medical aspirants.",
    overview:
      "NEET is the national entrance examination for undergraduate medical courses. Our preparation builds strong concepts with regular practice and quizzes.",
    audience: ["Class 11 and 12 Science (PCB) students", "Medical aspirants"],
    keywords: ["NEET coaching Bahadurgarh", "medical entrance coaching"],
  },
  {
    slug: "aiims-entrance",
    name: "AIIMS-Related Entrance",
    category: "engineering-medical",
    group: "Medical",
    icon: "medical",
    status: "offered",
    short: "Guidance for AIIMS-related entrance examination preparation.",
    overview:
      "Guidance for students preparing for AIIMS-related entrance examinations. Contact the institute to discuss the specific examination you are targeting.",
    audience: ["Medical and allied-health aspirants"],
    keywords: ["AIIMS entrance coaching", "medical coaching Bahadurgarh"],
  },

  // ───────────── CATEGORY D — SCHOOL ENTRANCE ─────────────
  {
    slug: "army-public-school",
    name: "Army Public School",
    category: "school-entrance",
    group: "School Entrance",
    icon: "school",
    status: "offered",
    short: "Admission test preparation for Army Public School.",
    overview:
      "Preparation support for students seeking admission to Army Public School, with age-appropriate concept building and practice.",
    audience: ["School students seeking Army Public School admission"],
    keywords: ["Army Public School entrance coaching"],
  },
  {
    slug: "jawahar-navodaya-vidyalaya",
    name: "Jawahar Navodaya Vidyalaya",
    category: "school-entrance",
    group: "School Entrance",
    icon: "school",
    status: "offered",
    short: "JNV Selection Test preparation.",
    overview:
      "Preparation support for the Jawahar Navodaya Vidyalaya Selection Test, helping young students build reasoning, arithmetic and language skills through regular practice.",
    audience: ["Students seeking admission to Jawahar Navodaya Vidyalaya"],
    keywords: ["Navodaya coaching Bahadurgarh", "JNV entrance coaching"],
  },
  {
    slug: "motilal-nehru-school-of-sports",
    name: "Motilal Nehru School of Sports",
    category: "school-entrance",
    group: "School Entrance",
    icon: "sports",
    status: "offered",
    short: "Written entrance test preparation for Motilal Nehru School of Sports, Rai.",
    overview:
      "Preparation support for the written entrance test of Motilal Nehru School of Sports, one of Haryana's well-known residential schools.",
    audience: ["Students seeking admission to Motilal Nehru School of Sports"],
    keywords: ["Motilal Nehru School of Sports entrance coaching"],
  },
  {
    slug: "kendriya-vidyalaya-admission",
    name: "Kendriya Vidyalaya Sangathan",
    category: "school-entrance",
    group: "School Entrance",
    icon: "school",
    status: "offered",
    short: "Admission test preparation for Kendriya Vidyalaya.",
    overview:
      "Preparation support for students appearing in Kendriya Vidyalaya admission tests, with focus on fundamentals and practice.",
    audience: ["Students seeking Kendriya Vidyalaya admission"],
    keywords: ["Kendriya Vidyalaya admission coaching"],
  },
  {
    slug: "sainik-school",
    name: "Sainik School",
    category: "school-entrance",
    group: "School Entrance",
    icon: "defence",
    status: "verify",
    short: "Sainik School entrance (AISSEE) preparation — availability to be confirmed.",
    overview:
      "Sainik School entrance preparation is listed in the institute's material, but current availability is awaiting confirmation. Please contact the institute to check whether a batch is available.",
    audience: ["Students aspiring to join a Sainik School"],
    keywords: ["Sainik School coaching Bahadurgarh"],
  },

  // ───────────── CATEGORY E — NURSING ─────────────
  {
    slug: "anm-nursing",
    name: "ANM",
    category: "nursing",
    group: "Nursing",
    icon: "nursing",
    status: "offered",
    short: "Auxiliary Nursing Midwifery entrance preparation.",
    overview:
      "Preparation support for Auxiliary Nursing Midwifery (ANM) entrance examinations, with concept-based learning and regular practice.",
    audience: ["Aspiring nursing students"],
    keywords: ["ANM entrance coaching", "nursing coaching Bahadurgarh"],
  },
  {
    slug: "gnm-nursing",
    name: "GNM",
    category: "nursing",
    group: "Nursing",
    icon: "nursing",
    status: "offered",
    short: "General Nursing and Midwifery entrance preparation.",
    overview:
      "Preparation support for General Nursing and Midwifery (GNM) entrance examinations, with regular practice and doubt-clearing support.",
    audience: ["Aspiring nursing students"],
    keywords: ["GNM entrance coaching", "nursing coaching Bahadurgarh"],
  },
  {
    slug: "bsc-nursing",
    name: "B.Sc Nursing",
    category: "nursing",
    group: "Nursing",
    icon: "nursing",
    status: "verify",
    short: "B.Sc Nursing entrance preparation — availability to be confirmed.",
    overview:
      "B.Sc Nursing entrance preparation is listed in the institute's material, but availability is awaiting confirmation. Please contact the institute to check.",
    audience: ["Class 12 Science students aspiring to a nursing degree"],
    keywords: ["BSc Nursing entrance coaching"],
  },
  {
    slug: "msc-nursing",
    name: "M.Sc Nursing",
    category: "nursing",
    group: "Nursing",
    icon: "nursing",
    status: "verify",
    short: "M.Sc Nursing entrance preparation — availability to be confirmed.",
    overview:
      "M.Sc Nursing entrance preparation is listed in the institute's material, but availability is awaiting confirmation. Please contact the institute to check.",
    audience: ["Nursing graduates aspiring to postgraduate study"],
    keywords: ["MSc Nursing entrance coaching"],
  },
];

export const teachingApproach = [
  "Concept-based classes by separate subject teachers",
  "Daily problem-solving sessions",
  "Doubt-clearing support from teachers",
  "Saturday quiz competitions to track progress",
  "Institute updates through the Dronacharya WhatsApp group",
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
export const coursesByCategory = (id: CategoryId) => courses.filter((c) => c.category === id);

/** Groups within a category, in catalogue order. */
export const groupsInCategory = (id: CategoryId) => {
  const map = new Map<string, Course[]>();
  for (const c of coursesByCategory(id)) {
    if (!map.has(c.group)) map.set(c.group, []);
    map.get(c.group)!.push(c);
  }
  return [...map.entries()].map(([group, items]) => ({ group, items }));
};

export const groupAnchor = (group: string) =>
  "group-" + group.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Options for the enquiry form dropdown. */
export const courseOptions = [
  ...categories.map((cat) => ({
    label: cat.shortLabel,
    options: coursesByCategory(cat.id).map((c) => c.name),
  })),
  { label: "Other", options: ["Scholarship Programme", "Not sure – need guidance"] },
];

export const isSchoolTuition = (courseName: string) =>
  courses.some((c) => c.name === courseName && c.category === "school-tuition");
