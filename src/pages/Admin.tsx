import { useMemo, useState } from "react";
import { Calendar, Download, Inbox, Loader2, Lock, LogOut, Mail, MessageCircle, Phone, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEO } from "@/components/SEO";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  created_at: string;
}

interface Subscriber {
  id: string;
  email: string;
  subscribed_at: string;
  is_active: boolean;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("en-KE", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function downloadCsv(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}

export default function Admin() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [tab, setTab] = useState<"contacts" | "subscribers">("contacts");
  const [query, setQuery] = useState("");

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setContacts(data.contacts ?? []);
        setSubscribers(data.subscribers ?? []);
        setAuthenticated(true);
      } else {
        setError(res.status === 429 ? "Too many attempts. Please wait a minute and try again." : "Incorrect password. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const q = query.trim().toLowerCase();
  const filteredContacts = useMemo(
    () => contacts.filter((c) => !q || [c.name, c.email, c.phone, c.service, c.message].some((v) => v?.toLowerCase().includes(q))),
    [contacts, q],
  );
  const filteredSubscribers = useMemo(() => subscribers.filter((s) => !q || s.email.toLowerCase().includes(q)), [subscribers, q]);

  if (!authenticated) {
    return (
      <div className="ink-section flex min-h-screen items-center justify-center p-4">
        <SEO title="Admin" path="/admin" noindex />
        <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
        <div aria-hidden className="absolute -z-10 h-96 w-96 glow-highlight" />
        <main className="w-full max-w-md rounded-3xl border border-white/10 bg-card p-8 text-foreground shadow-2xl sm:p-10">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Lock className="h-6 w-6" />
            </span>
            <h1 className="mt-6 text-2xl font-semibold">Admin dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Masira &amp; CO Consulting Ltd</p>
          </div>
          <form onSubmit={login} className="mt-8 space-y-4">
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-medium">
                Password
              </label>
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-invalid={!!error}
                aria-describedby={error ? "admin-error" : undefined}
              />
            </div>
            {error && (
              <p id="admin-error" role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" disabled={loading} className="w-full">
              {loading ? <Loader2 className="animate-spin" /> : null}
              {loading ? "Verifying…" : "Sign in"}
            </Button>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <SEO title="Admin" path="/admin" noindex />
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setAuthenticated(false);
                setPassword("");
                setContacts([]);
                setSubscribers([]);
              }}
            >
              <LogOut /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-10">
        <h1 className="text-3xl font-semibold">Dashboard</h1>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <StatCard icon={Inbox} value={contacts.length} label="Enquiries" />
          <StatCard icon={Users} value={subscribers.filter((s) => s.is_active).length} label="Active subscribers" />
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="tablist" className="inline-flex rounded-full border bg-card p-1">
            {(
              [
                ["contacts", `Enquiries (${contacts.length})`],
                ["subscribers", `Subscribers (${subscribers.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                  tab === key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1 md:w-72">
              <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" className="h-10 rounded-full pl-10" />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="h-10"
              onClick={() =>
                tab === "contacts"
                  ? downloadCsv("enquiries.csv", filteredContacts as unknown as Record<string, unknown>[])
                  : downloadCsv("subscribers.csv", filteredSubscribers as unknown as Record<string, unknown>[])
              }
            >
              <Download /> CSV
            </Button>
          </div>
        </div>

        <div className="mt-6">
          {tab === "contacts" ? (
            filteredContacts.length === 0 ? (
              <Empty text={q ? "No enquiries match your search." : "No enquiries yet. They'll appear here when clients get in touch."} />
            ) : (
              <ul className="space-y-4">
                {filteredContacts.map((c) => (
                  <li key={c.id} className="surface-card p-6">
                    <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-lg font-semibold">{c.name}</h2>
                          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                            {c.service || "General"}
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                          <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                            <Mail className="h-4 w-4" /> {c.email}
                          </a>
                          {c.phone && (
                            <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                              <Phone className="h-4 w-4" /> {c.phone}
                            </a>
                          )}
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" /> {formatDate(c.created_at)}
                          </span>
                        </div>
                        <p className="mt-4 whitespace-pre-line rounded-xl bg-muted/70 p-4 text-sm leading-relaxed">{c.message}</p>
                      </div>
                      <div className="flex shrink-0 gap-2 lg:flex-col">
                        <Button asChild size="sm">
                          <a href={`mailto:${c.email}?subject=${encodeURIComponent("Re: your enquiry to Masira & CO")}`}>
                            <Mail /> Reply
                          </a>
                        </Button>
                        {c.phone && (
                          <Button asChild size="sm" variant="outline">
                            <a
                              href={`https://wa.me/${c.phone.replace(/\D/g, "").replace(/^0/, "254")}?text=${encodeURIComponent(
                                `Hi ${c.name}, thank you for contacting Masira & CO Consulting!`,
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <MessageCircle /> WhatsApp
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : filteredSubscribers.length === 0 ? (
            <Empty text={q ? "No subscribers match your search." : "No subscribers yet."} />
          ) : (
            <div className="surface-card overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b bg-muted/60 text-left text-muted-foreground">
                  <tr>
                    <th className="p-4 font-medium">#</th>
                    <th className="p-4 font-medium">Email</th>
                    <th className="p-4 font-medium">Subscribed</th>
                    <th className="p-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredSubscribers.map((s, i) => (
                    <tr key={s.id} className="hover:bg-muted/40">
                      <td className="p-4 tabular-nums text-muted-foreground">{i + 1}</td>
                      <td className="p-4">
                        <a href={`mailto:${s.email}`} className="hover:text-primary">
                          {s.email}
                        </a>
                      </td>
                      <td className="p-4 text-muted-foreground">{formatDate(s.subscribed_at)}</td>
                      <td className="p-4">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-medium",
                            s.is_active ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
                          )}
                        >
                          {s.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, value, label }: { icon: typeof Inbox; value: number; label: string }) {
  return (
    <div className="surface-card flex items-center gap-4 p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
        <Icon className="h-6 w-6" />
      </span>
      <div>
        <p className="text-3xl font-semibold tabular-nums">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="rounded-3xl border border-dashed bg-card py-20 text-center text-muted-foreground">{text}</div>;
}
