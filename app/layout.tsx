import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import StickyActions from "@/components/sticky-actions";
import MotionProvider from "@/components/motion-provider";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema, restaurantSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const display = localFont({
  src: [
    {
      path: "./fonts/playfair-display-latin-variable.woff2",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "./fonts/playfair-display-latin-variable-italic.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-display",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const sans = localFont({
  src: [
    {
      path: "./fonts/manrope-latin-variable.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-sans",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Caffeine & Cravings | Vegetarian Cafe in Kapoorthala, Aliganj, Lucknow",
    template: "%s | Caffeine & Cravings",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "cafe in Kapoorthala",
    "best cafe in Kapoorthala",
    "coffee shop in Kapoorthala",
    "vegetarian cafe in Aliganj",
    "cafe in Aliganj Lucknow",
    "Caffeine & Cravings Lucknow",
    "best coffee in Aliganj",
    "affordable cafe in Lucknow",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Caffeine & Cravings | Vegetarian Cafe in Kapoorthala, Aliganj, Lucknow",
    description:
      "Speciality coffee, signature lattes, thick shakes and all-vegetarian comfort food in Kapoorthala, Aliganj. Brew, Bite & Bliss.",
    images: [
      {
        url: "/images/og-caffeine-and-cravings.jpg",
        width: 1200,
        height: 630,
        alt: "Caffeine & Cravings cafe front in Kapoorthala, Aliganj, Lucknow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caffeine & Cravings | Vegetarian Cafe in Kapoorthala, Lucknow",
    description:
      "Speciality coffee, signature lattes, shakes and vegetarian comfort food in Aliganj, Lucknow.",
    images: ["/images/og-caffeine-and-cravings.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#211813",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <StickyActions />
        </MotionProvider>
        <JsonLd data={[restaurantSchema(), organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
