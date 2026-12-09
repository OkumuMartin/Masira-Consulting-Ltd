import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

const suggestions = [
  { label: "Our services", to: "/services" },
  { label: "Insights & articles", to: "/blog" },
  { label: "About the firm", to: "/about" },
  { label: "Contact us", to: "/contact" },
];

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" path="/404" noindex />
      <section className="ink-section">
        <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
        <div aria-hidden className="absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 animate-drift glow-highlight" />
        <div className="container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
          <p className="text-[clamp(6rem,20vw,12rem)] font-semibold leading-none tracking-[-0.06em] text-white/10">404</p>
          <h1 className="-mt-6 text-display-md font-semibold text-white">
            This page has <span className="serif-accent text-gradient">moved on.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/65">
            The link may be broken or the page may have been removed. Here are some useful places to continue.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="highlight" size="lg">
              <Link to="/">
                <ArrowLeft /> Back to home
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
          <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/60">
            {suggestions.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="inline-flex items-center gap-1.5 hover:text-white">
                  {s.label} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
