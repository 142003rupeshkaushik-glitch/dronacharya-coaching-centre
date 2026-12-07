import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { organizationJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { AnnouncementTicker } from "@/components/layout/AnnouncementTicker";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { EnquiryProvider } from "@/components/enquiry/EnquiryProvider";
import { JsonLd } from "@/components/ui/JsonLd";

const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["500", "700"], variable: "--font-devanagari", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Dronacharya Coaching Center Bahadurgarh | SSC, CET, Banking, JEE, NEET Coaching Since 2006",
    template: "%s | Dronacharya Coaching Center",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Dronacharya Coaching Center",
    "Dronacharya Coaching Centre",
    "coaching center in Bahadurgarh",
    "coaching institute in Bahadurgarh",
    "SSC coaching Bahadurgarh",
    "Haryana CET coaching",
    "HSSC coaching",
    "banking coaching",
    "railway coaching",
    "police exam coaching",
    "JEE coaching",
    "NEET coaching",
    "school tuition classes Bahadurgarh",
    "competitive examination preparation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "Dronacharya Coaching Center, Bahadurgarh – Since 2006",
    description: siteConfig.description,
    url: "/",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og-image.jpg"] },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#A10F17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${inter.variable} ${devanagari.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white">
          Skip to main content
        </a>
        <EnquiryProvider>
          <Header />
          <AnnouncementTicker />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </EnquiryProvider>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
