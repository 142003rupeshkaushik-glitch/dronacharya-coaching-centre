import type { Metadata } from "next";
import { siteConfig } from "./config";

interface PageSeo {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function pageMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  const url = path === "/" ? "/" : path;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/images/og-image.jpg"],
    },
  };
}

/** LocalBusiness + EducationalOrganization structured data. No ratings included. */
export function organizationJsonLd() {
  const { address, geo, phone, hours, url, logo } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${url}/#organization`,
    name: siteConfig.name,
    alternateName: [siteConfig.nameHindi, ...siteConfig.alternateNames],
    description: siteConfig.description,
    url,
    logo: `${url}${logo.src}`,
    image: `${url}/images/og-image.jpg`,
    telephone: phone.tel,
    foundingDate: String(siteConfig.established),
    slogan: siteConfig.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.line1}, ${address.line2}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
    hasMap: siteConfig.maps.listing,
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", ...hours.schema }],
    areaServed: ["Bahadurgarh", "Haryana"],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteConfig.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
