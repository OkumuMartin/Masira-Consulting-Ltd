/**
 * Single source of truth for company details. Update contact info here and it
 * changes everywhere (navbar, footer, contact page, structured data, payments).
 */
export const SITE = {
  name: "Masira & CO Consulting Ltd",
  shortName: "Masira & CO",
  legalName: "Masira & Co Consulting Limited",
  url: "https://www.masiraconsultingltd.com",
  tagline: "Integrated consulting for ambitious businesses.",
  description:
    "Masira & CO Consulting Ltd delivers management consulting, HR solutions, accounting, ICT and marketing services for SMEs, startups and corporates in Nairobi, Kenya and East Africa.",
  ogImage: "/og-image.jpg",
  email: "info@masiraconsultingltd.com",
  phones: [
    { label: "Safaricom", display: "+254 141 482 542", tel: "+254141482542" },
    { label: "Airtel", display: "+254 751 128 860", tel: "+254751128860" },
  ],
  whatsapp: {
    number: "254141482542",
    message: "Hi, I'd like to inquire about your consulting services.",
  },
  address: {
    street: "Fedha, Embakasi East",
    city: "Nairobi",
    country: "Kenya",
    countryCode: "KE",
    mapsQuery: "Fedha, Embakasi East, Nairobi, Kenya",
  },
  hours: "Mon – Fri, 8:00 – 17:00 EAT",
  areaServed: ["KE", "TZ", "UG", "RW"],
} as const;

export const primaryPhone = SITE.phones[0];

export const whatsappUrl = (message: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.mapsQuery)}`;

export const absoluteUrl = (path = "/") => `${SITE.url}${path}`;

/**
 * <img fetchpriority> as a spreadable prop. React 18 doesn't know the
 * camelCase fetchPriority prop, but passes lowercase attributes through.
 */
export const fetchPriority = (priority: "high" | "low" | "auto") => ({ fetchpriority: priority }) as Record<string, string>;
