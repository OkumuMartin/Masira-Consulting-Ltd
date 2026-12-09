import { useEffect, useId, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { MapEmbed } from "@/components/MapEmbed";
import { Reveal } from "@/components/Reveal";
import { SEO } from "@/components/SEO";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/PageHero";
import { services } from "@/data/services";
import { SITE, whatsappUrl } from "@/lib/site";
import { isEmail } from "@/lib/validation";

type FormState = { name: string; email: string; phone: string; service: string; message: string; company: string };
type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", email: "", phone: "", service: "", message: "", company: "" };

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!isEmail(form.email)) errors.email = "Please enter a valid email address.";
  if (form.phone && form.phone.replace(/\D/g, "").length < 9) errors.phone = "Please enter a valid phone number.";
  if (!form.service) errors.service = "Please choose a service.";
  if (form.message.trim().length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  return errors;
}

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  // Pre-select a service when arriving from a "Discuss … needs" button.
  useEffect(() => {
    const requested = params.get("service");
    if (requested && services.some((s) => s.id === requested)) {
      setForm((f) => (f.service ? f : { ...f, service: requested }));
    }
  }, [params]);

  const update = (field: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const serviceTitle = services.find((s) => s.id === form.service)?.title ?? form.service;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, service: serviceTitle }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setForm(EMPTY);
      toast.success("Message sent", { description: "We'll get back to you within 24 hours." });
    } catch {
      setStatus("idle");
      toast.error("We couldn't send your message", {
        description: `Please try again, or email us at ${SITE.email}.`,
      });
    }
  };

  return (
    <>
      <SEO
        title="Contact Us"
        path="/contact"
        description={`Contact Masira & CO Consulting Ltd in Nairobi for a free consultation on management, HR, accounting, ICT or marketing. Call ${SITE.phones[0].display}.`}
        jsonLd={[
          organizationSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Contact us"
        breadcrumb={[{ label: "Contact" }]}
        title={
          <>
            Let's start a <span className="serif-accent text-gradient">conversation.</span>
          </>
        }
        description="Tell us where your business is heading and what's in the way. Your first consultation is free — and we reply within 24 hours."
      />

      <section className="py-20 md:py-28">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="surface-card p-6 sm:p-10">
              {status === "sent" ? (
                <div className="flex flex-col items-center py-16 text-center" role="status">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h2 className="mt-6 text-2xl font-semibold text-foreground">Thank you — message received</h2>
                  <p className="mt-3 max-w-sm text-muted-foreground">
                    A consultant will be in touch within 24 hours. For anything urgent, call or WhatsApp us.
                  </p>
                  <Button variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold text-foreground">Send us a message</h2>
                  <p className="mt-2 text-sm text-muted-foreground">Fields marked * are required.</p>
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                    {/* Honeypot: hidden from people, irresistible to spam bots. */}
                    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                      <label>
                        Company website
                        <input tabIndex={-1} autoComplete="off" name="company" value={form.company} onChange={update("company")} />
                      </label>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Full name" required error={errors.name}>
                        {(props) => (
                          <Input {...props} name="name" autoComplete="name" value={form.name} onChange={update("name")} placeholder="Jane Wanjiku" />
                        )}
                      </Field>
                      <Field label="Email" required error={errors.email}>
                        {(props) => (
                          <Input
                            {...props}
                            name="email"
                            type="email"
                            autoComplete="email"
                            inputMode="email"
                            value={form.email}
                            onChange={update("email")}
                            placeholder="jane@company.co.ke"
                          />
                        )}
                      </Field>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Phone" error={errors.phone}>
                        {(props) => (
                          <Input
                            {...props}
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            value={form.phone}
                            onChange={update("phone")}
                            placeholder="+254 7XX XXX XXX"
                          />
                        )}
                      </Field>
                      <Field label="Service needed" required error={errors.service}>
                        {(props) => (
                          <NativeSelect {...props} name="service" value={form.service} onChange={update("service")}>
                            <option value="" disabled>
                              Select a service
                            </option>
                            {services.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.title}
                              </option>
                            ))}
                            <option value="other">Something else</option>
                          </NativeSelect>
                        )}
                      </Field>
                    </div>
                    <Field label="How can we help?" required error={errors.message}>
                      {(props) => (
                        <Textarea
                          {...props}
                          name="message"
                          rows={6}
                          maxLength={2000}
                          value={form.message}
                          onChange={update("message")}
                          placeholder="A few lines about your business and what you'd like to achieve…"
                        />
                      )}
                    </Field>
                    <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
                      {status === "sending" ? (
                        <>
                          <Loader2 className="animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send message <ArrowRight className="transition-transform group-hover/btn:translate-x-1" />
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      We use your details only to respond to your enquiry. See our Privacy Policy in the footer.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          {/* Contact details */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal delay={100} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <ContactCard icon={Phone} title="Call us">
                {SITE.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-primary">
                    {p.display} <span className="text-xs text-muted-foreground">({p.label})</span>
                  </a>
                ))}
              </ContactCard>
              <ContactCard icon={Mail} title="Email us">
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-primary">
                  {SITE.email}
                </a>
              </ContactCard>
              <ContactCard icon={MessageCircle} title="WhatsApp" className="sm:col-span-2 lg:col-span-1">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Chat with a consultant →
                </a>
              </ContactCard>
            </Reveal>
            <Reveal delay={180}>
              <MapEmbed />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/** Label + control + error message, wired together for screen readers. */
function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; required?: boolean }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? errorId : undefined, required })}
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: typeof Phone;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`surface-card flex gap-4 p-6 ${className ?? ""}`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
        <Icon aria-hidden className="h-5 w-5" />
      </span>
      <div className="min-w-0 space-y-1 text-[0.95rem] text-foreground">
        <p className="text-sm font-semibold text-muted-foreground">{title}</p>
        {children}
      </div>
    </div>
  );
}
