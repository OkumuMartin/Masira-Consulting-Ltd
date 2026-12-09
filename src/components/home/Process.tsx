import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";

const steps = [
  { title: "Discover", desc: "We listen first — your goals, constraints and the numbers behind them." },
  { title: "Diagnose", desc: "A clear-eyed assessment that pinpoints what will genuinely move the needle." },
  { title: "Deliver", desc: "Practical solutions implemented alongside your team, not just recommended." },
  { title: "Sustain", desc: "KPIs, training and follow-through so the results last long after we leave." },
];

export function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="How we work"
          align="center"
          title={
            <>
              A clear path from challenge <span className="serif-accent text-primary">to results</span>
            </>
          }
          description="Every engagement follows a disciplined four-stage approach, so you always know what happens next."
        />
        <div className="relative">
        <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
        <ol className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="relative">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border bg-background text-sm font-semibold tabular-nums text-primary shadow-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.desc}</p>
            </Reveal>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
