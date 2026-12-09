import { SEO } from "@/components/SEO";
import { organizationSchema } from "@/lib/schema";
import { Hero } from "@/components/home/Hero";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Stats } from "@/components/home/Stats";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { LatestInsights } from "@/components/home/LatestInsights";
import { CTASection } from "@/components/sections/CTASection";
import { SITE } from "@/lib/site";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  publisher: { "@id": `${SITE.url}/#organization` },
};

export default function Index() {
  return (
    <>
      <SEO path="/" jsonLd={[organizationSchema, websiteSchema]} />
      <Hero />
      <ServicesGrid />
      <WhyChooseUs />
      <Stats />
      <Process />
      <Testimonials />
      <LatestInsights />
      <CTASection />
    </>
  );
}
