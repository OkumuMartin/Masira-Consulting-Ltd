import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: { label: string; to?: string }[];
  children?: ReactNode;
}

/** Dark, editorial header used at the top of every interior page. */
export function PageHero({ eyebrow, title, description, breadcrumb, children }: PageHeroProps) {
  return (
    <section className="ink-section">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] animate-drift glow-highlight" />
      <div aria-hidden className="absolute -bottom-48 left-0 -z-10 h-[26rem] w-[26rem] glow-brand" />

      <div className="container pb-20 pt-14 md:pb-28 md:pt-20">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-10 animate-rise">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/50">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {breadcrumb.map((item) => (
                <li key={item.label} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden className="h-3 w-3" />
                  {item.to ? (
                    <Link to={item.to} className="hover:text-white">
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white/80">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="max-w-3xl">
          <p className="eyebrow eyebrow-light animate-rise">{eyebrow}</p>
          <h1 className="mt-6 animate-rise-solid text-display-lg font-semibold text-white">{title}</h1>
          {description && (
            <p className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-white/70 [animation-delay:120ms] md:text-xl">
              {description}
            </p>
          )}
          {children && <div className="mt-10 animate-rise [animation-delay:200ms]">{children}</div>}
        </div>
      </div>
    </section>
  );
}
