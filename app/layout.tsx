import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/config";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `${BUSINESS.name}, a home nail studio`,
    template: `%s · ${BUSINESS.name}`,
  },
  description:
    "An intimate home nail studio. Gel, builder, full sets, and freehand nail art, booked by the hour with Stephie. Google Calendar booking, hour-long appointments.",
  keywords: [
    "home nail studio",
    "gel nails",
    "builder gel",
    "BIAB",
    "nail art",
    "aura nails",
    "chrome nails",
    "nail appointment booking",
    "nailmestephiee",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${BUSINESS.name}, a home nail studio`,
    description:
      "Gel, builder, full sets, and freehand nail art, booked by the hour with Stephie.",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name}, a home nail studio`,
    description:
      "Gel, builder, full sets, and freehand nail art, booked by the hour.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#271a1e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrument.variable} antialiased`}
    >
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
