# Dronacharya Coaching Center — Official Website

द्रोणाचार्य कोचिंग सेंटर · Bahadurgarh, Haryana · Since 2006

A production-ready, WhatsApp-first admission enquiry website built with **Next.js 16 (App Router)**, TypeScript,
Tailwind CSS v4, Framer Motion, React Hook Form + Zod and Lucide icons. Every page is statically prerendered (53 routes).

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run lint
```

Requires Node.js 20+.

## Deployment

1. Copy `.env.example` to `.env.local` (or set in your host) and set `NEXT_PUBLIC_SITE_URL` to the real domain.
   This drives canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph and structured data.
2. **Vercel (recommended):** import the repository, add `NEXT_PUBLIC_SITE_URL`, deploy. No other settings needed.
3. **Any Node host:** `npm ci && npm run build && npm start` (set `PORT` if needed).
4. After launch: submit `https://<domain>/sitemap.xml` in Google Search Console and link the website from the Google Business Profile.

No API keys, database or WhatsApp Business API credentials are required.

## Where to edit content

| What | File |
| --- | --- |
| Business info (phone, address, hours, maps, rating, claims, social links) | `lib/config.ts` |
| Courses, categories, availability status | `lib/courses.ts` |
| Ticker, features, methodology, FAQ, testimonials, achievers, gallery, faculty | `lib/content.ts` |
| WhatsApp message format | `lib/whatsapp.ts` |
| Form validation rules and dropdown options | `lib/validation.ts` |
| SEO helpers and structured data | `lib/seo.ts` |
| Brand colours, fonts, watermark (12% opacity), ticker CSS | `app/globals.css` |

### Adding real photos
Put optimised images (WebP, ~1600px wide max) in `public/images/<folder>/` and reference them in `lib/content.ts`:
- **Gallery:** set `src`, `width`, `height` on items in `galleryItems` (items without `src` show a "Photo coming soon" tile).
- **Achievers:** add entries to `achievers` — only verified results, with the student's permission. While the list is empty,
  labelled placeholder cards appear in development only; production shows an honest "profiles being verified" note.
- **Faculty:** add entries to `faculty` — only details supplied by the institute.

## Project structure

```
app/                  Routes: / about courses courses/[slug] results scholarships faculty gallery contact
                      privacy-policy terms, plus sitemap.ts robots.ts icon.png apple-icon.png favicon.ico
components/
  layout/             Header (sticky + mobile drawer), AnnouncementTicker, Footer, FloatingActions
  enquiry/            EnquiryForm, EnquiryProvider (site-wide dialog), EnquiryButton
  courses/            CourseCard, CourseExplorer (category tabs)
  gallery/            Gallery with lightbox
  sections/           Hero, TrustStrip, About, Courses, WhyChooseUs, Methodology, Achievers, Scholarship,
                      Testimonials, Gallery, FAQ, Enquiry, Contact, PageHero, CtaBand, LegalPage
  ui/                 Logo, Icons, SectionHeading, Reveal, CopyButton, JsonLd
lib/                  config, courses, content, whatsapp, validation, seo, ui
public/images/        dronacharya-logo.webp, dronacharya-logo-watermark.webp, og-image.jpg, + asset folders
originals/            Untouched original logo file
```

## How the enquiry works

1. Student fills the form (inline on Home / Contact / course pages, or the dialog opened by any "Enquire" button —
   course buttons preselect the course).
2. Zod validates on the client (Indian mobile numbers, email, required fields, consent).
3. The details are formatted into the institute's message template, URL-encoded, and opened via
   `https://wa.me/919996362780?text=…`.
4. The page shows **"Your WhatsApp message is ready. Please press SEND to complete your enquiry."** with fallbacks:
   Try WhatsApp Again / Call Institute / Copy Enquiry Details. If the browser blocks the new tab, an "Open WhatsApp" button appears.

Nothing is stored on a server. If you later want enquiries saved to a database (e.g. Supabase), add a Route Handler that
re-validates with `enquirySchema` from `lib/validation.ts` before storing.

## Information to verify before publication

- [ ] Google rating **4.6★ / 30 reviews** — update or hide via `siteConfig.googleRating` (not used in structured data).
- [ ] **"Registered with the Haryana Government"** claim — toggle via `siteConfig.claims.haryanaGovtRegistered`.
- [ ] **+91 99963 62780** is registered on WhatsApp Business.
- [ ] Map pin at 28.6914927, 76.9310885 shows the institute.
- [ ] **Sainik School**, **B.Sc Nursing** and **M.Sc Nursing** availability — marked "to be confirmed"; set `status: "offered"` in `lib/courses.ts` once confirmed (or remove).
- [ ] "Haryana Police", "AIIMS-related entrance", "KVS recruitment" wording matches what the institute actually teaches.
- [ ] Official social media profile URLs (add to `siteConfig.social`).
- [ ] Optional: Dronacharya Academy logo (not supplied) — place in `public/images/dronacharya-academy-logo.webp` if wanted.

The director's name is intentionally not shown anywhere. The second phone number from the banner is not used.
"100% SUCCESS" is presented as a motto, not a result guarantee (see Terms).
