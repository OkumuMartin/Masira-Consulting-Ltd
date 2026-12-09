import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { clientIp, isEmail, rateLimited, str } from "./_lib";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  if (rateLimited(`subscribe:${clientIp(req)}`, 5, 10 * 60_000)) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  const email = str((req.body ?? {}).email, 254).toLowerCase();
  if (!isEmail(email)) return res.status(400).json({ error: "A valid email is required" });

  // Upsert = no duplicates; re-subscribing reactivates.
  const { error } = await supabase.from("newsletter_subscribers").upsert([{ email }], { onConflict: "email" });
  if (error) {
    console.error("subscribe: db upsert failed", error);
    return res.status(500).json({ error: "Subscription failed" });
  }

  try {
    await resend.emails.send({
      from: "Masira Consulting <info@masiraconsultingltd.com>",
      to: email,
      subject: "Welcome to Masira & CO Insights",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f1729;">
          <h2>You're subscribed!</h2>
          <p>Thank you for subscribing to <strong>Masira &amp; CO Insights</strong>.</p>
          <p>You'll receive practical articles on strategy, compliance, people and growth — straight to your inbox.</p>
          <p>Best regards,<br/><strong>The Masira &amp; CO team</strong></p>
        </div>`,
    });
  } catch (err) {
    console.error("subscribe: welcome email failed", err);
  }

  return res.status(200).json({ success: true });
}
