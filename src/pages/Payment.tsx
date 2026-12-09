import { useEffect, useRef, useState, type ReactNode } from "react";
import { Building2, Check, CheckCircle2, Copy, Loader2, Lock, Mail, ShieldCheck, Smartphone, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Reveal } from "@/components/Reveal";
import { SEO } from "@/components/SEO";
import { PageHero } from "@/components/sections/PageHero";
import { SITE, primaryPhone } from "@/lib/site";
import { normalizeKenyanPhone } from "@/lib/validation";
import { cn } from "@/lib/utils";

const bankDetails = [
  { label: "Bank", value: "EQUITY BANK KENYA" },
  { label: "Account name", value: "MASIRA CONSULTING LTD" },
  { label: "Account number", value: "1600287121641" },
  { label: "Branch", value: "FEDHA BRANCH, NAIROBI" },
  { label: "SWIFT code", value: "EQBLKENA" },
];

const PURPOSES = ["Consultation Fee", "Service Invoice", "Retainer Payment", "Training Fee", "Other"];

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "waiting"; checkoutRequestId: string; phone: string }
  | { kind: "success"; receipt?: string; amount?: number }
  | { kind: "failed"; message: string }
  | { kind: "timeout" };

const POLL_INTERVAL = 3000;
const POLL_TIMEOUT = 120_000;

export default function Payment() {
  const [tab, setTab] = useState<"mpesa" | "bank">("mpesa");

  return (
    <>
      <SEO
        title="Make a Payment"
        path="/payment"
        description="Pay Masira & CO Consulting Ltd securely via M-Pesa STK push or bank transfer to our Equity Bank account."
      />
      <PageHero
        eyebrow="Secure payments"
        breadcrumb={[{ label: "Payment" }]}
        title={
          <>
            Make a <span className="serif-accent text-gradient">payment.</span>
          </>
        }
        description="Pay for consultations, invoices or retainers in seconds with M-Pesa, or by direct bank transfer."
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <Reveal>
            <div role="tablist" aria-label="Payment method" className="grid grid-cols-2 gap-2 rounded-2xl border bg-muted/50 p-1.5">
              <TabButton id="mpesa" active={tab === "mpesa"} onClick={() => setTab("mpesa")} icon={Smartphone} title="M-Pesa" subtitle="Instant STK push" />
              <TabButton id="bank" active={tab === "bank"} onClick={() => setTab("bank")} icon={Building2} title="Bank transfer" subtitle="Equity Bank" />
            </div>

            <div className="mt-6">
              <div role="tabpanel" id="panel-mpesa" aria-labelledby="tab-mpesa" hidden={tab !== "mpesa"}>
                <MpesaPanel />
              </div>
              <div role="tabpanel" id="panel-bank" aria-labelledby="tab-bank" hidden={tab !== "bank"}>
                <BankPanel />
              </div>
            </div>

            <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
              <Lock aria-hidden className="h-3.5 w-3.5" />
              Need help?{" "}
              <a href={`tel:${primaryPhone.tel}`} className="font-medium text-primary hover:underline">
                Call {primaryPhone.display}
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function TabButton({
  id,
  active,
  onClick,
  icon: Icon,
  title,
  subtitle,
}: {
  id: string;
  active: boolean;
  onClick: () => void;
  icon: typeof Smartphone;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      id={`tab-${id}`}
      aria-selected={active}
      aria-controls={`panel-${id}`}
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-300",
        active ? "bg-card shadow-soft" : "text-muted-foreground hover:text-foreground",
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
          active ? "bg-primary text-primary-foreground" : "bg-muted",
        )}
      >
        <Icon aria-hidden className="h-5 w-5" />
      </span>
      <span>
        <span className={cn("block text-sm font-semibold", active && "text-foreground")}>{title}</span>
        <span className="hidden text-xs text-muted-foreground sm:block">{subtitle}</span>
      </span>
    </button>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="surface-card p-6 sm:p-10">{children}</div>;
}

function MpesaPanel() {
  const [form, setForm] = useState({ name: "", phone: "", amount: "", purpose: PURPOSES[0] });
  const [errors, setErrors] = useState<{ phone?: string; amount?: string }>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const cancelled = useRef(false);

  useEffect(() => {
    cancelled.current = false;
    return () => {
      cancelled.current = true;
    };
  }, []);

  // Poll our status endpoint until Safaricom's callback marks the payment.
  useEffect(() => {
    if (status.kind !== "waiting") return;
    const started = Date.now();
    let timer: number;

    const poll = async () => {
      try {
        const res = await fetch(`/api/mpesa-status?checkoutRequestId=${encodeURIComponent(status.checkoutRequestId)}`);
        if (res.ok) {
          const data: { status?: string; mpesa_receipt?: string; amount?: number; result_desc?: string } = await res.json();
          if (cancelled.current) return;
          if (data.status === "completed") {
            setStatus({ kind: "success", receipt: data.mpesa_receipt, amount: data.amount });
            return;
          }
          if (data.status === "failed") {
            setStatus({ kind: "failed", message: data.result_desc || "The payment was cancelled or declined." });
            return;
          }
        }
      } catch {
        /* transient network error — keep polling */
      }
      if (Date.now() - started > POLL_TIMEOUT) setStatus({ kind: "timeout" });
      else timer = window.setTimeout(poll, POLL_INTERVAL);
    };

    timer = window.setTimeout(poll, POLL_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [status]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = normalizeKenyanPhone(form.phone);
    const amount = Number(form.amount);
    const found: typeof errors = {};
    if (!phone) found.phone = "Enter a valid Safaricom number, e.g. 0712 345 678.";
    if (!Number.isInteger(amount) || amount < 1) found.amount = "Enter a whole amount of at least KES 1.";
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/mpesa-stkpush", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, amount, purpose: form.purpose, clientName: form.name }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success && data.checkoutRequestId) {
        setStatus({ kind: "waiting", checkoutRequestId: data.checkoutRequestId, phone: form.phone });
      } else {
        setStatus({ kind: "idle" });
        toast.error("Couldn't start the payment", { description: data.error || "Please try again." });
      }
    } catch {
      setStatus({ kind: "idle" });
      toast.error("Network error", { description: "Check your connection and try again." });
    }
  };

  const reset = () => {
    setStatus({ kind: "idle" });
    setForm((f) => ({ ...f, amount: "" }));
  };

  if (status.kind === "waiting") {
    return (
      <Panel>
        <StatusView
          icon={
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
              <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
              <Smartphone className="h-7 w-7" />
            </span>
          }
          title="Check your phone"
          text={`We've sent an M-Pesa prompt to ${status.phone}. Enter your PIN to complete the payment — this page will update automatically.`}
        >
          <p className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
            <Loader2 className="h-4 w-4 animate-spin" /> Waiting for confirmation…
          </p>
        </StatusView>
      </Panel>
    );
  }

  if (status.kind === "success") {
    return (
      <Panel>
        <StatusView
          icon={
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="h-8 w-8" />
            </span>
          }
          title="Payment received — thank you!"
          text="Your payment has been confirmed. A copy of the M-Pesa receipt has also been sent to you by SMS."
        >
          {status.receipt && (
            <p className="rounded-xl bg-muted px-5 py-3 font-mono text-sm">
              Receipt: <strong>{status.receipt}</strong>
              {status.amount ? ` · KES ${Number(status.amount).toLocaleString("en-KE")}` : ""}
            </p>
          )}
          <Button variant="outline" onClick={reset}>
            Make another payment
          </Button>
        </StatusView>
      </Panel>
    );
  }

  if (status.kind === "failed" || status.kind === "timeout") {
    return (
      <Panel>
        <StatusView
          icon={
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <XCircle className="h-8 w-8" />
            </span>
          }
          title={status.kind === "failed" ? "Payment not completed" : "Still waiting for confirmation"}
          text={
            status.kind === "failed"
              ? status.message
              : `We haven't received confirmation yet. If you completed the payment you'll get an M-Pesa SMS — forward the receipt to ${SITE.email} and we'll reconcile it.`
          }
        >
          <Button onClick={reset}>Try again</Button>
        </StatusView>
      </Panel>
    );
  }

  return (
    <Panel>
      <h2 className="text-2xl font-semibold text-foreground">Pay with M-Pesa</h2>
      <p className="mt-2 text-sm text-muted-foreground">You'll receive a secure prompt on your phone to enter your PIN.</p>
      <form onSubmit={submit} noValidate className="mt-8 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="pay-name" className="mb-2 block text-sm font-medium">
              Full name
            </label>
            <Input id="pay-name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Wanjiku" />
          </div>
          <div>
            <label htmlFor="pay-phone" className="mb-2 block text-sm font-medium">
              M-Pesa number <span className="text-primary">*</span>
            </label>
            <Input
              id="pay-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="07XX XXX XXX"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "pay-phone-error" : undefined}
            />
            {errors.phone && (
              <p id="pay-phone-error" role="alert" className="mt-2 text-sm text-destructive">
                {errors.phone}
              </p>
            )}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="pay-amount" className="mb-2 block text-sm font-medium">
              Amount (KES) <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">KES</span>
              <Input
                id="pay-amount"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                required
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="5,000"
                className="pl-14"
                aria-invalid={!!errors.amount}
                aria-describedby={errors.amount ? "pay-amount-error" : undefined}
              />
            </div>
            {errors.amount && (
              <p id="pay-amount-error" role="alert" className="mt-2 text-sm text-destructive">
                {errors.amount}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="pay-purpose" className="mb-2 block text-sm font-medium">
              Payment for
            </label>
            <NativeSelect id="pay-purpose" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })}>
              {PURPOSES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </NativeSelect>
          </div>
        </div>
        <Button type="submit" size="xl" disabled={status.kind === "sending"} className="w-full bg-[#16a34a] text-white hover:bg-[#15803d]">
          {status.kind === "sending" ? (
            <>
              <Loader2 className="animate-spin" /> Sending prompt…
            </>
          ) : (
            <>
              <Smartphone /> Pay now with M-Pesa
            </>
          )}
        </Button>
        <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck aria-hidden className="h-3.5 w-3.5" />
          Processed securely by Safaricom M-Pesa. We never see your PIN.
        </p>
      </form>
    </Panel>
  );
}

function StatusView({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-5 py-8 text-center" aria-live="polite">
      {icon}
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
      <p className="max-w-md leading-relaxed text-muted-foreground">{text}</p>
      {children}
    </div>
  );
}

function BankPanel() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied((c) => (c === label ? null : c)), 2000);
    } catch {
      toast.error("Couldn't copy — please copy it manually.");
    }
  };

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent("Payment proof — bank transfer")}&body=${encodeURIComponent(
    "Hello Masira & CO,\n\nI have made a bank transfer. Please find my proof of payment attached.\n\nName:\nAmount:\nDate:\nReference:\n",
  )}`;

  return (
    <Panel>
      <h2 className="text-2xl font-semibold text-foreground">Bank transfer</h2>
      <p className="mt-2 text-sm text-muted-foreground">Transfer directly to our Equity Bank account. Tap any detail to copy it.</p>

      <dl className="mt-8 divide-y rounded-2xl border">
        {bankDetails.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.label}</dt>
              <dd className="mt-1 truncate font-semibold tabular-nums text-foreground">{item.value}</dd>
            </div>
            <button
              type="button"
              onClick={() => copy(item.label, item.value)}
              aria-label={`Copy ${item.label}`}
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                copied === item.label ? "bg-success/10 text-success" : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {copied === item.label ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        ))}
      </dl>
      <span aria-live="polite" className="sr-only">
        {copied ? `${copied} copied` : ""}
      </span>

      <ol className="mt-8 space-y-3 text-sm text-muted-foreground">
        {[
          "Transfer the amount via your banking app or any Equity Bank branch.",
          "Use your name or invoice number as the payment reference.",
          `Email your proof of payment to ${SITE.email}.`,
          "We'll confirm receipt within 24 hours.",
        ].map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>

      <Button asChild size="lg" className="mt-8 w-full">
        <a href={mailto}>
          <Mail /> Email proof of payment
        </a>
      </Button>
    </Panel>
  );
}
