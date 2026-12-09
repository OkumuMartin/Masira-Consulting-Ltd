import { useState } from "react";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { isEmail } from "@/lib/validation";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      setEmail("");
      toast.success("You're subscribed", { description: "Look out for our latest insights in your inbox." });
    } catch {
      setState("idle");
      toast.error("Subscription failed", { description: "Please try again in a moment." });
    }
  };

  return (
    <Reveal className="ink-section rounded-[2rem] px-6 py-14 sm:px-12 md:py-16">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -right-24 -top-24 -z-10 h-80 w-80 glow-highlight" />
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow eyebrow-light">Newsletter</p>
          <h2 className="mt-5 text-display-md font-semibold">
            Insights, <span className="serif-accent text-gradient">in your inbox.</span>
          </h2>
          <p className="mt-4 max-w-md text-white/65">
            Practical articles on strategy, compliance, people and growth. No spam — unsubscribe anytime.
          </p>
        </div>
        {state === "done" ? (
          <p role="status" className="rounded-2xl border border-white/15 bg-white/5 p-6 text-white/85">
            Thanks for subscribing! Check your inbox for a welcome email.
          </p>
        ) : (
          <form onSubmit={subscribe} noValidate className="w-full">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Mail aria-hidden className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.co.ke"
                  aria-invalid={!!error}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="h-14 w-full rounded-full border border-white/15 bg-white/5 pl-12 pr-5 text-white placeholder:text-white/40 focus-visible:border-highlight focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-highlight/20"
                />
              </div>
              <Button type="submit" variant="highlight" size="xl" disabled={state === "sending"}>
                {state === "sending" ? <Loader2 className="animate-spin" /> : <ArrowRight />}
                Subscribe
              </Button>
            </div>
            {error && (
              <p id="newsletter-error" role="alert" className="mt-3 text-sm text-red-300">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </Reveal>
  );
}
