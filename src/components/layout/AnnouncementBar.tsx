import { useEffect, useState } from "react";
import { Clock, Mail, Phone, Sparkles, X } from "lucide-react";
import { SITE, primaryPhone } from "@/lib/site";

const nairobiTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Nairobi",
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/**
 * Live Nairobi office time. Isolated in its own component so the per-second
 * tick re-renders only this <time> element, not the whole header. Renders a
 * fixed-width placeholder on the server to avoid hydration mismatches/CLS.
 */
function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="hidden items-center gap-1.5 sm:inline-flex">
      <Clock aria-hidden className="h-3 w-3 text-highlight" />
      <span className="text-white/50">Nairobi</span>
      <time
        className="inline-block min-w-[13.5ch] tabular-nums text-white/85"
        dateTime={now?.toISOString()}
        suppressHydrationWarning
      >
        {now ? nairobiTime.format(now).replace(",", "") : " "}
      </time>
    </span>
  );
}

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="relative z-50 bg-ink-900 text-[0.75rem] text-white/80">
      <div className="container flex h-10 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-5">
          <a href={`tel:${primaryPhone.tel}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <Phone aria-hidden className="h-3 w-3 text-highlight" />
            <span>{primaryPhone.display}</span>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="hidden items-center gap-1.5 transition-colors hover:text-white md:inline-flex"
          >
            <Mail aria-hidden className="h-3 w-3 text-highlight" />
            <span>{SITE.email}</span>
          </a>
        </div>
        <div className="flex items-center gap-5">
          <LiveClock />
          <span className="hidden items-center gap-1.5 lg:inline-flex">
            <Sparkles aria-hidden className="h-3 w-3 text-highlight" />
            Free initial consultation for new clients
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Dismiss announcement"
            className="-mr-2 rounded-full p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
