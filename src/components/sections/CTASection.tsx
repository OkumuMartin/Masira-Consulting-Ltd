import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { primaryPhone } from "@/lib/site";

interface CTASectionProps {
  title?: React.ReactNode;
  description?: string;
}

export function CTASection({
  title = (
    <>
      Ready to transform <span className="serif-accent text-gradient">your business?</span>
    </>
  ),
  description = "Let's discuss how our integrated solutions can help you reach your goals. Your first consultation is on us.",
}: CTASectionProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <Reveal className="ink-section rounded-[2rem] px-6 py-16 text-center sm:px-12 md:py-24">
          <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
          <div aria-hidden className="absolute -left-24 -top-24 -z-10 h-80 w-80 animate-drift glow-highlight" />
          <div aria-hidden className="absolute -bottom-32 -right-16 -z-10 h-96 w-96 glow-brand" />

          <h2 className="mx-auto max-w-3xl text-display-md font-semibold text-white">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">{description}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="highlight" size="xl">
              <Link to="/contact">
                Book a free consultation
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={`tel:${primaryPhone.tel}`}>
                <Phone />
                {primaryPhone.display}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
