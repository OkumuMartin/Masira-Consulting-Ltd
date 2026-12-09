import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { SEO } from "@/components/SEO";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { services } from "@/data/services";
import { SITE, absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Is the first consultation really free?",
    a: "Yes. Your initial consultation is free and carries no obligation. We use it to understand your goals and recommend the right next step.",
  },
  {
    q: "Do you work with small businesses and startups?",
    a: "Absolutely. We serve SMEs, startups and established corporates, and scale every engagement to the size and budget of the business.",
  },
  {
    q: "Which areas do you serve?",
    a: "We are headquartered in Fedha, Nairobi and work with clients across Kenya and the wider East African region, both on-site and remotely.",
  },
  {
    q: "Can I combine several services?",
    a: "Yes — that is where we add the most value. A single team can, for example, set up your payroll, keep your books KRA-compliant and modernise your IT.",
  },
  {
    q: "How do I pay for services?",
    a: "You can pay securely online via M-Pesa or by bank transfer to our Equity Bank account from our payments page.",
  },
];

/** Highlights the sub-nav chip for whichever service section is on screen. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const serviceIds = services.map((s) => s.id);

export default function Services() {
  const active = useActiveSection(serviceIds);

  return (
    <>
      <SEO
        title="Services"
        path="/services"
        description="Management consulting, HR solutions, sales & marketing, accounting, ICT consultancy and training for businesses in Nairobi, Kenya and East Africa."
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: s.title,
                description: s.description,
                url: absoluteUrl(`/services#${s.id}`),
                provider: { "@id": `${SITE.url}/#organization` },
                areaServed: "KE",
              },
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Our services"
        breadcrumb={[{ label: "Services" }]}
        title={
          <>
            Integrated solutions for <span className="serif-accent text-gradient">every business need.</span>
          </>
        }
        description="From strategy to execution, our six practices cover every aspect of growth and operational excellence — individually or as one joined-up team."
      />

      {/* Sticky sub-navigation */}
      <nav
        aria-label="Service categories"
        className="sticky top-16 z-30 border-b bg-background/85 backdrop-blur-xl backdrop-saturate-150 md:top-[72px]"
      >
        <div className="container">
          <ul className="scrollbar-hide -mx-1 flex gap-1 overflow-x-auto py-3">
            {services.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active === s.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <s.icon aria-hidden className="h-4 w-4" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {services.map((service, si) => (
        <section
          key={service.id}
          id={service.id}
          aria-labelledby={`${service.id}-title`}
          className={cn("scroll-mt-32 py-20 md:py-28", si % 2 === 1 && "bg-muted/50")}
        >
          <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:sticky lg:top-40 lg:col-span-5 lg:self-start">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                  <service.icon aria-hidden className="h-6 w-6" />
                </span>
                <span className="text-sm font-medium tabular-nums text-muted-foreground">
                  {String(si + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                </span>
              </div>
              <h2 id={`${service.id}-title`} className="mt-8 text-display-md font-semibold text-foreground">
                {service.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{service.description}</p>
              <ul className="mt-8 space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 font-medium text-foreground">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-primary">
                      <Check aria-hidden className="h-3.5 w-3.5" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-10">
                <Link to={`/contact?service=${service.id}`}>
                  Discuss {service.label.toLowerCase()} needs
                  <ArrowRight className="transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </Button>
            </Reveal>

            <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {service.items.map((item, i) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={(i % 2) * 90}
                  className="surface-card group p-7 transition-[box-shadow,transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                    <item.icon aria-hidden className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* FAQ — native <details>: accessible, zero JavaScript */}
      <section className="border-t py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions, <span className="serif-accent text-primary">answered</span>
                </>
              }
              description="Can't find what you're looking for? Get in touch — we're happy to help."
            />
          </div>
          <Reveal className="divide-y rounded-3xl border bg-card lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group px-6 md:px-8 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-medium text-foreground">
                  {f.q}
                  <Plus
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="-mt-2 pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
