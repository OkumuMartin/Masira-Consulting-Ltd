import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";

const stats = [
  { value: 500, suffix: "+", label: "Clients served", description: "Businesses supported across East Africa" },
  { value: 10, suffix: "+", label: "Years of experience", description: "Combined expertise of our consultants" },
  { value: 98, suffix: "%", label: "Client satisfaction", description: "Rated excellent by our clients" },
  { value: 50, suffix: "+", label: "Transformations", description: "Businesses with measurable growth results" },
];

export function Stats() {
  return (
    <section className="ink-section py-24 md:py-28" aria-labelledby="impact-heading">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-64 w-[50rem] -translate-x-1/2 glow-highlight opacity-50" />

      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-light justify-center">Our impact</p>
          <h2 id="impact-heading" className="mt-5 text-display-md font-semibold">
            Numbers that speak <span className="serif-accent text-gradient">for themselves</span>
          </h2>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 90}
              as="li"
              className="border-white/10 px-4 text-center odd:border-r sm:px-8 lg:border-r lg:last:border-r-0"
            >
              <p className="text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-white">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 font-medium text-white">{s.label}</p>
              <p className="mt-1.5 text-sm text-white/55">{s.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
