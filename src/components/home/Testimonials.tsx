import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

// TODO(client): these appear to be template placeholders — replace with real,
// attributable client testimonials (with their permission) before relying on them.
const testimonials = [
  {
    quote:
      "Their team transformed our HR operations completely. The outsourcing solution saved us 40% in operational costs while improving employee satisfaction scores.",
    name: "Sarah Mokoena",
    title: "CEO, TechBridge Solutions",
  },
  {
    quote:
      "The strategic consulting team helped us navigate a complex market entry. Revenue grew 3x within 18 months of implementing their recommendations.",
    name: "David Nkosi",
    title: "Managing Director, GreenField Exports",
  },
  {
    quote:
      "Their ICT consultancy modernised our entire infrastructure. The cybersecurity framework they implemented gives us peace of mind every day.",
    name: "Amanda Chen",
    title: "CTO, MediCare Group",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setCurrent((c) => (c + 1) % count), 7000);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const go = (delta: number) => setCurrent((c) => (c + delta + count) % count);

  return (
    <section className="bg-muted/50 py-24 md:py-32" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="container">
        <Reveal className="mx-auto max-w-4xl">
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
            <p className="eyebrow flex justify-center">Client stories</p>

            {/* All slides share one grid cell: height = tallest slide, no jumps. */}
            <div className="mt-10 grid" aria-live={paused ? "polite" : "off"}>
              {testimonials.map((t, i) => (
                <figure
                  key={t.name}
                  aria-hidden={i !== current}
                  className={cn(
                    "text-center transition-[opacity,transform] duration-700 ease-out-expo [grid-area:1/1]",
                    i === current ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
                  )}
                >
                  <blockquote className="text-balance font-serif text-[clamp(1.5rem,3.2vw,2.4rem)] italic leading-[1.3] text-foreground">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-10 flex items-center justify-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {initials(t.name)}
                    </span>
                    <span className="text-left">
                      <span className="block font-semibold text-foreground">{t.name}</span>
                      <span className="block text-sm text-muted-foreground">{t.title}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-12 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={`Show testimonial ${i + 1} of ${count}`}
                    aria-current={i === current}
                    className="flex h-6 min-w-6 items-center justify-center"
                  >
                    <span
                      className={cn(
                        "block h-1.5 rounded-full transition-all duration-500",
                        i === current ? "w-8 bg-primary" : "w-1.5 bg-foreground/20",
                      )}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
