import { Award, Clock, Shield, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const reasons = [
  {
    icon: Award,
    title: "Proven expertise",
    desc: "Decades of combined experience across industries and disciplines in Kenya and East Africa.",
  },
  {
    icon: TrendingUp,
    title: "Results-driven",
    desc: "Measurable outcomes with clear KPIs and full accountability to your business goals.",
  },
  {
    icon: Shield,
    title: "Trusted partner",
    desc: "Confidential, reliable and fully committed to your long-term success.",
  },
  {
    icon: Clock,
    title: "Agile delivery",
    desc: "Rapid deployment with flexible engagement models tailored to your needs.",
  },
];

const facts = [
  { value: "Kenya", label: "Headquartered in Nairobi" },
  { value: "5+", label: "Industries covered" },
  { value: "East Africa", label: "Region served" },
  { value: "24/7", label: "Client support" },
];

export function WhyChooseUs() {
  return (
    <section className="bg-muted/50 py-24 md:py-32">
      <div className="container grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Why choose us</p>
            <h2 className="mt-5 text-display-md font-semibold text-foreground">
              Why leading organisations choose <span className="serif-accent text-primary">Masira &amp; CO</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We combine deep local knowledge with proven methodologies to deliver transformative results for
              businesses of every size.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 80}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border bg-card text-primary shadow-soft">
                  <r.icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={120} className="ink-section rounded-[2rem] p-8 shadow-lift sm:p-12">
          <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
          <div aria-hidden className="absolute -right-20 -top-20 -z-10 h-72 w-72 glow-highlight" />
          <p className="eyebrow eyebrow-light">Experience</p>
          <p className="mt-8 text-[clamp(4.5rem,10vw,7rem)] font-semibold leading-none tracking-[-0.05em]">
            10<span className="text-highlight">+</span>
          </p>
          <p className="mt-4 max-w-xs text-lg text-white/75">Years of combined experience serving businesses in East Africa</p>
          <dl className="mt-12 grid grid-cols-2 gap-3">
            {facts.map((f) => (
              <div
                key={f.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]"
              >
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-xl font-semibold text-white">{f.value}</dd>
                <dd className="mt-1 text-xs text-white/55">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
