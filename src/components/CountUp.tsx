import { useEffect, useRef } from "react";

interface CountUpProps {
  value: number;
  suffix?: string;
  duration?: number;
}

/**
 * Animated number. Server HTML contains the final value (good for SEO and
 * no-JS); when scrolled into view it counts up by writing to the DOM directly
 * from requestAnimationFrame — zero React re-renders per frame.
 */
export function CountUp({ value, suffix = "", duration = 1800 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = `${Math.round(eased * value)}${suffix}`;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        el.textContent = `0${suffix}`;
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
