import { Helmet } from "react-helmet-async";
import { SITE, absoluteUrl } from "@/lib/site";

interface SEOProps {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  noindex?: boolean;
  /** One or more JSON-LD objects. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function SEO({ title, description = SITE.description, path, type = "website", image, noindex, jsonLd }: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} — Business Consulting in Nairobi, Kenya`;
  const url = absoluteUrl(path);
  const img = image ?? absoluteUrl(SITE.ogImage);
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : <link rel="canonical" href={url} />}

      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_KE" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
