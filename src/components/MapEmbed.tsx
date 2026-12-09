import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { SITE, mapsUrl } from "@/lib/site";

/**
 * Click-to-load map facade. A Google Maps iframe pulls ~1 MB of script; we
 * only load it when the visitor actually asks for the map.
 */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title={`Map showing ${SITE.address.mapsQuery}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address.mapsQuery)}&z=14&output=embed`}
        className="h-72 w-full rounded-3xl border"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="ink-section flex h-72 flex-col items-center justify-center rounded-3xl p-6 text-center">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -z-10 h-40 w-40 glow-highlight" />
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-highlight text-ink shadow-glow">
        <MapPin className="h-5 w-5" />
      </span>
      <p className="mt-4 font-semibold">
        {SITE.address.street}, {SITE.address.city}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10"
        >
          Show interactive map
        </button>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-white/90"
        >
          <Navigation className="h-3.5 w-3.5" /> Directions
        </a>
      </div>
    </div>
  );
}
