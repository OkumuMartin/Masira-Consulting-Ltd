import { NavLink, Link } from "react-router-dom";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { navLinks } from "./nav";

/** Mobile navigation drawer — its own chunk, downloaded on first tap only. */
export default function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-[88vw] max-w-sm flex-col gap-0 p-0">
        <div className="border-b px-6 py-5">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Logo />
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {[...navLinks, { label: "Pay Now", to: "/payment" } as const].map((link, i) => (
              <li key={link.to} className="animate-rise" style={{ animationDelay: `${60 + i * 40}ms` }}>
                <SheetClose asChild>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between rounded-xl px-4 py-3.5 text-[1.05rem] font-medium transition-colors",
                        isActive ? "bg-secondary text-secondary-foreground" : "text-foreground hover:bg-muted",
                      )
                    }
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden className="h-4 w-4 opacity-40" />
                  </NavLink>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-4 border-t bg-muted/40 px-6 py-6">
          <Button asChild size="lg" className="w-full">
            <Link to="/contact">Book a free consultation</Link>
          </Button>
          <div className="space-y-2.5 text-sm text-muted-foreground">
            {SITE.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2.5 hover:text-foreground">
                <Phone aria-hidden className="h-4 w-4 text-primary" />
                {p.display} <span className="text-xs opacity-70">({p.label})</span>
              </a>
            ))}
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 hover:text-foreground">
              <Mail aria-hidden className="h-4 w-4 text-primary" />
              {SITE.email}
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
