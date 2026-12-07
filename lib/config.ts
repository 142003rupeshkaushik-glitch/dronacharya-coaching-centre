/**
 * Central business configuration for Dronacharya Coaching Center.
 *
 * Every page and component reads business facts from here. Update a value once
 * and it changes everywhere. Items marked `verify` came from supplied material
 * and should be confirmed by the institute before (or soon after) launch.
 */

export const siteConfig = {
  name: "Dronacharya Coaching Center",
  shortName: "Dronacharya",
  nameHindi: "द्रोणाचार्य कोचिंग सेंटर",
  wordmarkHindi: "द्रोणाचार्य",
  alternateNames: ["Dronacharya Coaching Centre", "Dronacharya Coaching Institute Bahadurgarh"],
  category: "Coaching Center / Competitive Examination Preparation Institute",
  established: 2006,
  slogan: "100% SUCCESS",
  tagline: "Your Preparation. Our Guidance. Your Success.",
  description:
    "Dronacharya Coaching Center, Bahadurgarh (since 2006) prepares students for SSC, HSSC, Haryana CET, DSSSB, Banking, Railway, Police, Defence, IIT-JEE, NEET, school entrance and nursing examinations, plus school tuition for Classes 6–12.",

  /** Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  phone: {
    display: "+91 99963 62780",
    tel: "+919996362780",
    /** Digits only, country code first — used for wa.me links. */
    whatsapp: "919996362780",
  },

  address: {
    line1: "Corner Building, Metro Pillar 844",
    line2: "Railway Road",
    city: "Bahadurgarh",
    state: "Haryana",
    postalCode: "124507",
    country: "India",
    countryCode: "IN",
    full: "Corner Building, Metro Pillar 844, Railway Road, Bahadurgarh, Haryana 124507, India",
    plusCode: "MWRJ+HC Bahadurgarh",
    landmarks: [
      "Under the metro line",
      "Near Metro Pillar 844",
      "Corner building, above A4U Unisex Salon",
      "Near Bahadurgarh Railway Station",
    ],
  },

  geo: { lat: 28.6914927, lng: 76.9310885 },

  maps: {
    listing: "https://maps.app.goo.gl/rxzCyrhF6JvoqRMu9",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=28.6914927%2C76.9310885",
    embed: "https://maps.google.com/maps?q=28.6914927,76.9310885&z=17&hl=en&output=embed",
  },

  hours: {
    summary: "Mon–Sat: 8:00 AM – 7:00 PM",
    rows: [
      { days: "Monday – Saturday", time: "8:00 AM – 7:00 PM" },
      { days: "Sunday", time: "Closed" },
    ],
    /** schema.org OpeningHoursSpecification */
    schema: {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "19:00",
    },
  },

  /**
   * Google rating as supplied (4.6★ from 30 reviews). VERIFY the live figures on
   * the Maps listing before publication. Set `show: false` to hide everywhere.
   * Never added to structured data.
   */
  googleRating: { show: true, value: 4.6, count: 30 },

  /** Claims from the institute's promotional material. VERIFY before publication. */
  claims: {
    haryanaGovtRegistered: true,
  },

  /** Add official profile URLs here once supplied. Empty = hidden. */
  social: [] as { label: string; href: string }[],

  colors: {
    maroon: "#A10F17",
    red: "#B5121B",
    maroonDark: "#750A10",
    orange: "#F7941D",
    orangeLight: "#FFF0DC",
    white: "#FFFFFF",
    soft: "#FFF9F5",
    text: "#252525",
    textMuted: "#686868",
  },

  logo: {
    src: "/images/dronacharya-logo.webp",
    watermark: "/images/dronacharya-logo-watermark.webp",
    width: 629,
    height: 640,
    alt: "Dronacharya Coaching Center logo – 100% Success, Since 2006",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/results", label: "Results & Achievers" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/faculty", label: "Faculty" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;
