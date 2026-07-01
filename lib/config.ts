// Single source of truth for the studio: brand, hours, and the service menu.
// Safe to import from both server and client code (no secrets, only public info).

export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  durationMin: number;
  /** A hex color, or the literal "iridescent" for the aura/chrome finish. */
  swatch: string;
};

/** [openHour, closeHour) in 24h studio-local time, or null when the studio is closed. */
export type DayHours = [number, number] | null;

export const BUSINESS = {
  name: "nailmestephiee",
  wordmark: "Nail me,",
  wordmarkAccent: "Stephie",
  artist: "Stephie",
  tagline: "A home nail studio",
  city: "by appointment",
  instagram: "https://www.instagram.com/nailmestephiee/",
  instagramHandle: "@nailmestephiee",

  // Public site URL - used for canonical links, sitemap, and OG tags.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nailmestephiee.com",

  // Local-SEO / GEO fields. Fill these in with the studio's real details so
  // search and AI answer engines can place the business. Leave blank to omit.
  location: {
    addressLocality: "", // e.g. "Toronto"
    addressRegion: "", // e.g. "ON"
    postalCode: "",
    country: "", // ISO code, e.g. "CA"
    areaServed: "your city and nearby neighbourhoods",
    priceRange: "$$",
    currency: "USD",
  },

  // Studio timezone drives all availability math. Override with BUSINESS_TIMEZONE.
  timezone: process.env.BUSINESS_TIMEZONE || "America/New_York",

  // Every appointment is a single one-hour slot.
  slotMinutes: 60,
  // Bookings must be made at least this many hours ahead.
  leadTimeHours: 12,
  // How far into the future the calendar opens.
  maxAdvanceDays: 60,

  // Opening hours per weekday (0 = Sunday … 6 = Saturday).
  hours: {
    0: null, // Sunday - closed
    1: null, // Monday - resting & restocking
    2: [10, 18],
    3: [10, 18],
    4: [10, 18],
    5: [10, 19], // Friday - later evenings
    6: [10, 16], // Saturday - half day
  } as Record<number, DayHours>,
} as const;

// Studio-builder credit shown in the footer.
export const CREDIT = {
  name: "MAPL TECH",
  url: "https://www.mapltech.com",
  label: "www.mapltech.com",
} as const;

export const SERVICES: Service[] = [
  {
    id: "classic-gel",
    name: "Classic Gel",
    tagline: "The weekly ritual",
    description:
      "Shape, cuticle care, and a flawless single-colour gel finish that lasts. The quiet luxury of a perfect hand.",
    price: 45,
    durationMin: 60,
    swatch: "#E8B4AE",
  },
  {
    id: "builder-gel",
    name: "Builder Gel",
    tagline: "Strength that grows",
    description:
      "A BIAB overlay sculpted onto your natural nails: reinforced, never bulky, so your own length can finally thrive.",
    price: 55,
    durationMin: 60,
    swatch: "#E7D6C2",
  },
  {
    id: "full-set",
    name: "Full Set",
    tagline: "Length, made to measure",
    description:
      "Gel extensions built to the shape and length you've been saving on your camera roll. Almond, square, or whisper-fine stiletto.",
    price: 65,
    durationMin: 60,
    swatch: "#7C2F49",
  },
  {
    id: "nail-art",
    name: "Nail Art",
    tagline: "Your idea, my brushes",
    description:
      "Chrome, aura, micro-french, or hand-painted: the freehand hour. Bring a reference or a feeling; we'll design it together.",
    price: 60,
    durationMin: 60,
    swatch: "iridescent",
  },
  {
    id: "soak-refresh",
    name: "Soak-off & Refresh",
    tagline: "A clean slate",
    description:
      "Gentle removal of your old set and a brand-new one in a single sitting. Your nails leave healthier than they arrived.",
    price: 50,
    durationMin: 60,
    swatch: "#B98A6E",
  },
];

export function serviceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

// Frequently asked questions - rendered on the page AND emitted as FAQ
// structured data, so keep the two in sync by sourcing both from here.
export const FAQS: [string, string][] = [
  [
    "How does booking work?",
    "Pick a service, a day, and an open hour. The moment it's confirmed you'll get a Google Calendar invite with everything you need, including the studio address.",
  ],
  [
    "Can I reschedule?",
    "Of course. Reply to your confirmation email or message me on Instagram at least 12 hours ahead and we'll find a new hour.",
  ],
  [
    "Do you remove other salons' work?",
    "Yes, choose Soak-off & Refresh. I'll take the old set off gently and rebuild from a clean, healthy base.",
  ],
  [
    "How long will gel last?",
    "Two to three weeks with a little aftercare. Keep a bottle of cuticle oil by the sink, wear gloves for the washing up, and they'll keep their shine.",
  ],
  [
    "Where is the studio?",
    "It's a home studio, so the exact address is shared with your confirmation rather than posted publicly. It's calm, clean, and easy to find.",
  ],
  [
    "How do I pay?",
    "Cash, card, or tap on the day. Full sets may ask for a small deposit to hold the hour.",
  ],
];

export type StudioPublicConfig = {
  timezone: string;
  leadTimeHours: number;
  maxAdvanceDays: number;
  slotMinutes: number;
  /** JS getDay() indices (0=Sun … 6=Sat) the studio is closed. */
  closedWeekdays: number[];
};

/** The subset of config safe (and useful) to hand to client components. */
export function getPublicConfig(): StudioPublicConfig {
  const closedWeekdays = Object.entries(BUSINESS.hours)
    .filter(([, hours]) => hours === null)
    .map(([day]) => Number(day));

  return {
    timezone: BUSINESS.timezone,
    leadTimeHours: BUSINESS.leadTimeHours,
    maxAdvanceDays: BUSINESS.maxAdvanceDays,
    slotMinutes: BUSINESS.slotMinutes,
    closedWeekdays,
  };
}
