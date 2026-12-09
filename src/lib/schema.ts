import { SITE, absoluteUrl } from "@/lib/site";

/** Organization / LocalBusiness schema for the home & contact pages. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: absoluteUrl("/favicon-512.png"),
  image: absoluteUrl(SITE.ogImage),
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phones[0].tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressCountry: SITE.address.countryCode,
  },
  areaServed: SITE.areaServed,
  priceRange: "KES",
  contactPoint: SITE.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: "customer service",
    areaServed: "KE",
    availableLanguage: ["English", "Swahili"],
  })),
};

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
