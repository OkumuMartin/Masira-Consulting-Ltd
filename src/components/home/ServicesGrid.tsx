import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { services } from "@/data/services";

export function ServicesGrid() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Comprehensive solutions, <span className="serif-accent text-primary">one partner.</span>
            </>
          }
          description="End-to-end consulting designed to accelerate growth, optimise operations and future-proof your organisation."
          aside={
            <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-semibold text-primary">
              View all services
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />

        <ul className="grid gap-px overflow-hidden rounded-3xl border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={(i % 3) * 80} className="bg-card">
              <Link
                to={`/services#${service.id}`}
                className="group relative flex h-full flex-col p-8 transition-colors duration-500 hover:bg-muted/40 md:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon aria-hidden className="h-[22px] w-[22px]" />
                  </span>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground md:mt-10">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{service.summary}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-80 transition-opacity group-hover:opacity-100">
                  Learn more
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
