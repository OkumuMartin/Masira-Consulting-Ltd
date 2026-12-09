import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { clientIp, rateLimited, safeEqual, str } from "./_lib";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const expected = process.env.ADMIN_DASHBOARD_PASSWORD;
  if (!expected) {
    console.error("admin: ADMIN_DASHBOARD_PASSWORD is not set");
    return res.status(500).json({ error: "Admin is not configured" });
  }

  // Throttle password guessing: 10 attempts per IP per 15 minutes.
  if (rateLimited(`admin:${clientIp(req)}`, 10, 15 * 60_000)) {
    return res.status(429).json({ error: "Too many attempts" });
  }

  const password = str((req.body ?? {}).password, 200);
  if (!safeEqual(password, expected)) {
    return res.status(401).json({ error: "Invalid password" });
  }

  const [contacts, subscribers] = await Promise.all([
    supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }),
    supabase.from("newsletter_subscribers").select("*").order("subscribed_at", { ascending: false }),
  ]);

  if (contacts.error || subscribers.error) {
    console.error("admin: fetch failed", contacts.error ?? subscribers.error);
    return res.status(500).json({ error: "Failed to fetch data" });
  }

  return res.status(200).json({ contacts: contacts.data, subscribers: subscribers.data });
}
