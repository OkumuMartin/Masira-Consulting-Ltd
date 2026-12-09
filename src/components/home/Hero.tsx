import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { fetchPriority } from "@/lib/site";
import hero640Avif from "@/assets/hero/hero-640.avif";
import hero1024Avif from "@/assets/hero/hero-1024.avif";
import hero1600Avif from "@/assets/hero/hero-1600.avif";
import hero1920Avif from "@/assets/hero/hero-1920.avif";
import hero640Webp from "@/assets/hero/hero-640.webp";
import hero1024Webp from "@/assets/hero/hero-1024.webp";
import hero1600Webp from "@/assets/hero/hero-1600.webp";
import hero1920Webp from "@/assets/hero/hero-1920.webp";

const WORDS = ["excellence", "growth", "success", "innovation"];

/**
 * Rotating accent word. All words share one grid cell so the line width is
 * always the widest word — the headline never reflows (zero layout shift).
 */
function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">{WORDS[0]}.</span>
      <span aria-hidden className="inline-grid pb-[0.12em] align-bottom">
        {WORDS.map((word, i) => (
          <span
            key={word}
            className={`serif-accent text-gradient pr-[0.08em] transition-[opacity,transform] duration-700 ease-out-expo [grid-area:1/1] ${
              i === index ? "opacity-100" : "translate-y-[0.3em] opacity-0"
            }`}
          >
            {word}.
          </span>
        ))}
      </span>
    </>
  );
}

export function Hero() {
  return (
    <section className="ink-section">
      {/* Background photo: responsive AVIF/WebP, high fetch priority (LCP). */}
      <picture>
        <source
          type="image/avif"
          srcSet={`${hero640Avif} 640w, ${hero1024Avif} 1024w, ${hero1600Avif} 1600w, ${hero1920Avif} 1920w`}
          sizes="100vw"
        />
        <source
          type="image/webp"
          srcSet={`${hero640Webp} 640w, ${hero1024Webp} 1024w, ${hero1600Webp} 1600w, ${hero1920Webp} 1920w`}
          sizes="100vw"
        />
        <img
          src={hero1600Webp}
          alt=""
          width={1920}
          height={1080}
          {...fetchPriority("high")}
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_center]"
        />
      </picture>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 opacity-50" />

      <div className="container relative grid items-center gap-12 pb-20 pt-16 md:pb-28 md:pt-24 lg:min-h-[min(calc(100svh-112px),56rem)] lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-8">
          <p className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pl-2 pr-4 text-xs font-medium text-white/80">
            <span className="h-2 w-2 animate-pulse-ring rounded-full bg-highlight" />
            Nairobi's trusted business consultants
          </p>

          <h1 className="mt-8 animate-rise-solid text-display-xl font-semibold text-white">
            Empowering businesses with integrated <RotatingWord />
          </h1>

          <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-white/70 [animation-delay:150ms] md:text-xl">
            From strategy to execution — management consulting, HR, accounting, ICT and marketing solutions that drive
            measurable growth across Kenya and East Africa.
          </p>

          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:250ms] sm:flex-row">
            <Button asChild variant="highlight" size="xl">
              <Link to="/contact">
                Book a free consultation
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/services">Explore our services</Link>
            </Button>
          </div>

          <ul className="mt-12 flex animate-rise flex-wrap gap-x-6 gap-y-3 text-sm text-white/65 [animation-delay:350ms]">
            {services.map((s) => (
              <li key={s.id} className="inline-flex items-center gap-2">
                <Check aria-hidden className="h-3.5 w-3.5 text-highlight" />
                {s.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Floating glass card (desktop) */}
        <aside className="hidden animate-rise [animation-delay:450ms] lg:col-span-4 lg:block">
          <div className="ml-auto max-w-sm rounded-3xl border border-white/15 bg-white/[0.07] p-7 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-highlight/15 text-highlight">
                <Clock3 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Free initial consultation</p>
                <p className="text-xs text-white/55">We respond within 24 hours</p>
              </div>
            </div>
            <div className="my-6 h-px bg-white/10" />
            <p className="text-[0.95rem] leading-relaxed text-white/75">
              Six integrated practices. One accountable partner who understands Kenyan business, regulation and markets.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-highlight hover:underline"
            >
              Tell us about your goals <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
