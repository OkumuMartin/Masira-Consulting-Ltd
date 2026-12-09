import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered entrance animation in ~40 lines of CSS + one shared
 * IntersectionObserver — replaces framer-motion (~45 KB gzipped) sitewide.
 * Content is visible without JS (see `.js .reveal` in index.css).
 */
let observer: IntersectionObserver | null = null;

const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
    );
  }
  return observer;
};

interface RevealProps {
  as?: ElementType;
  /** Stagger delay in ms. */
  delay?: number;
  className?: string;
  children?: ReactNode;
  id?: string;
}

export function Reveal({ as: Tag = "div", delay = 0, className, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag ref={ref} className={cn("reveal", className)} style={style} {...rest}>
      {children}
    </Tag>
  );
}
