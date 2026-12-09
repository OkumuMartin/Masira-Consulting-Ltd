import { Link } from "react-router-dom";
import { ArrowRight, Eye, Handshake, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SEO } from "@/components/SEO";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { services } from "@/data/services";

const values = [
  { icon: Target, title: "Excellence", desc: "We hold every engagement to the highest professional standard." },
  { icon: ShieldCheck, title: "Integrity", desc: "Transparency and ethical practice guide every decision we make." },
  { icon: Handshake, title: "Collaboration", desc: "We work shoulder-to-shoulder with clients to co-create solutions." },
  { icon: Lightbulb, title: "Innovation", desc: "We apply modern, proven approaches for lasting impact." },
];

// TODO(client): confirm the leadership line-up, titles and bios; add headshots
// to src/assets/team/ to replace the monogram avatars.
const team = [
  {
    name: "Wilson Masira",
    role: "Founder & Chief Executive Officer",
    bio: "20+ years in management consulting across Africa. Leads the firm's strategy, HR advisory and finance practices.",
  },
  {
    name: "Martin Okumu",
    role: "Director, ICT",
    bio: "Digital transformation specialist with an enterprise background, leading our technology and cybersecurity advisory.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        path="/about"
        description="Meet Masira & CO Consulting Ltd — our mission, values and leadership team, and our commitment to helping businesses in Nairobi, Kenya and East Africa grow."
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About us"
        breadcrumb={[{ label: "About" }]}
        title={
          <>
            Building better businesses, <span className="serif-accent text-gradient">together.</span>
          </>
        }
        description="Masira & CO Consulting Ltd is a multi-disciplinary professional services firm, founded in 2025, dedicated to empowering organisations across Kenya and East Africa with integrated business solutions."
      />

      {/* Story + mission/vision */}
      <section className="py-24 md:py-32">
        <div className="container grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Our story</p>
            <h2 className="mt-5 text-display-md font-semibold text-foreground">
              One partner for the whole <span className="serif-accent text-primary">business.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Growing organisations rarely face one problem at a time. Strategy, people, money, technology and market
              reach are connected — so our advice is too. We bring {services.length} specialist practices together
              under one roof, so you get joined-up solutions and a single team accountable for results.
            </p>
            <Link to="/services" className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary">
              Explore our services
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                icon: Target,
                title: "Our mission",
                text: "To provide accessible, high-quality consulting that enables businesses of every size to optimise operations, develop talent and achieve sustainable growth.",
              },
              {
                icon: Eye,
                title: "Our vision",
                text: "To be Africa's most trusted consulting partner — known for transformative results and long-term client relationships.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 100} className="surface-card p-8 md:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <card.icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-8 text-xl font-semibold text-foreground">{card.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{card.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/50 py-24 md:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Our values"
            align="center"
            title={
              <>
                What <span className="serif-accent text-primary">drives</span> us
              </>
            }
          />
          <ul className="grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="bg-card p-8 md:p-10">
                <v.icon aria-hidden className="h-6 w-6 text-primary" />
                <h3 className="mt-8 text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 md:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title={
              <>
                Meet the people <span className="serif-accent text-primary">behind the work</span>
              </>
            }
            description="Senior practitioners who stay involved in every engagement — from first conversation to final results."
          />
          <ul className="grid gap-6 md:grid-cols-2">
            {team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 100} className="surface-card flex flex-col gap-6 p-8 sm:flex-row sm:items-center md:p-10">
                <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-ink text-2xl font-semibold text-white">
                  <span className="serif-accent text-3xl text-highlight">{initials(m.name)}</span>
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{m.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{m.role}</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
