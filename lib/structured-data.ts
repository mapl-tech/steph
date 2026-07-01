// JSON-LD structured data for SEO and generative/answer engines (GEO).
// Everything is derived from config so the markup can't drift from the page.

import { BUSINESS, FAQS, SERVICES } from "./config";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

function openingHours() {
  return Object.entries(BUSINESS.hours)
    .filter(([, hours]) => hours !== null)
    .map(([day, hours]) => {
      const [open, close] = hours as [number, number];
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_NAMES[Number(day)],
        opens: `${pad(open)}:00`,
        closes: `${pad(close)}:00`,
      };
    });
}

export function nailSalonJsonLd() {
  const { location } = BUSINESS;
  const hasAddress = Boolean(location.addressLocality);

  return {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${BUSINESS.siteUrl}/#studio`,
    name: BUSINESS.name,
    description:
      "An intimate home nail studio offering gel, builder, full sets, and freehand nail art, booked by the hour with Stephie.",
    url: BUSINESS.siteUrl,
    image: `${BUSINESS.siteUrl}/opengraph-image`,
    priceRange: location.priceRange,
    sameAs: [BUSINESS.instagram],
    areaServed: location.areaServed || undefined,
    ...(hasAddress
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: location.addressLocality,
            addressRegion: location.addressRegion || undefined,
            postalCode: location.postalCode || undefined,
            addressCountry: location.country || undefined,
          },
        }
      : {}),
    openingHoursSpecification: openingHours(),
    makesOffer: SERVICES.map((s) => ({
      "@type": "Offer",
      priceCurrency: location.currency,
      price: s.price,
      itemOffered: {
        "@type": "Service",
        name: s.name,
        description: s.description,
      },
    })),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BUSINESS.name,
    url: BUSINESS.siteUrl,
  };
}
