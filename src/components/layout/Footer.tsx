import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import type { LegalDoc } from "@/components/legal/LegalDialog";
import { services } from "@/data/services";
import { SITE, mapsUrl, whatsappUrl } from "@/lib/site";
import { navLinks } from "./nav";

// Policies (and the dialog library) download only when someone opens one.
const LegalDialog = lazy(() => import("@/components/legal/LegalDialog").then((m) => ({ default: m.LegalDialog })));

export function Footer() {
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [legalRequested, setLegalRequested] = useState(false);
  const openLegal = (doc: LegalDoc) => {
    setLegalRequested(true);
    setLegal(doc);
  };
  const year = new Date().getFullYear();

  return (
    <footer className="ink-section border-t border-white/5">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 glow-highlight opacity-50"
      />

      <div className="container pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Integrated business solutions that help organisations across Kenya and East Africa grow with clarity,
              compliance and confidence.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition-colors hover:border-highlight/60 hover:text-white"
            >
              <span className="h-2 w-2 animate-pulse-ring rounded-full bg-highlight" />
              Chat with us on WhatsApp
            </a>
          </div>

          <FooterColumn title="Company" className="lg:col-span-2">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="link-underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/payment" className="link-underline">
                Make a payment
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title="Services" className="lg:col-span-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className="link-underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact" className="lg:col-span-3">
            <li>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                {SITE.address.street}, {SITE.address.city}
              </a>
            </li>
            {SITE.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="flex gap-3 hover:text-white">
                  <Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${SITE.email}`} className="flex gap-3 break-all hover:text-white">
                <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                {SITE.email}
              </a>
            </li>
          </FooterColumn>
        </div>

        <div className="mt-20 overflow-hidden border-t border-white/10 pt-10">
          <p
            aria-hidden
            className="select-none whitespace-nowrap text-[clamp(3rem,11vw,9.5rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-white/[0.06]"
          >
            Masira <span className="serif-accent">&amp;</span> CO
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 pb-16 text-xs text-white/50 md:flex-row md:items-center md:pb-0 md:pr-20">
          <p suppressHydrationWarning>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => openLegal("privacy")} className="hover:text-white">
              Privacy Policy
            </button>
            <button type="button" onClick={() => openLegal("terms")} className="hover:text-white">
              Terms of Service
            </button>
            <a href="#top" className="inline-flex items-center gap-1 hover:text-white">
              Back to top <ArrowUpRight aria-hidden className="h-3 w-3 -rotate-45" />
            </a>
          </div>
        </div>
      </div>

      {legalRequested && (
        <Suspense fallback={null}>
          <LegalDialog doc={legal} onClose={() => setLegal(null)} />
        </Suspense>
      )}
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm text-white/70 [&_a:hover]:text-white">{children}</ul>
    </div>
  );
}
