import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { clientIp, escapeHtml, escapeMultiline, isEmail, rateLimited, str } from "./_lib";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = "Masira Consulting <info@masiraconsultingltd.com>";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const body = (req.body ?? {}) as Record<string, unknown>;

  // Honeypot: real visitors never see this field. Pretend success for bots.
  if (str(body.company, 200)) return res.status(200).json({ success: true });

  if (rateLimited(`contact:${clientIp(req)}`, 5, 10 * 60_000)) {
    return res.status(429).json({ error: "Too many messages. Please try again later." });
  }

  const name = str(body.name, 100);
  const email = str(body.email, 254);
  const phone = str(body.phone, 30);
  const service = str(body.service, 100);
  const message = str(body.message, 2000);

  if (!name || !isEmail(email) || message.length < 2) {
    return res.status(400).json({ error: "Please provide your name, a valid email and a message." });
  }

  // 1. Save first — the enquiry must never be lost, even if email fails.
  const { error: dbError } = await supabase.from("contact_submissions").insert([{ name, email, phone, service, message }]);
  if (dbError) {
    console.error("contact: db insert failed", dbError);
    return res.status(500).json({ error: "Failed to save your message" });
  }

  // 2. Emails are best-effort: log failures but still report success.
  const results = await Promise.allSettled([
    resend.emails.send({
      from: FROM,
      to: email,
      subject: "We received your message",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f1729;">
          <h2>Hello ${escapeHtml(name)},</h2>
          <p>Thank you for reaching out to <strong>Masira &amp; CO Consulting Ltd</strong>.</p>
          <p>We have received your message and a consultant will get back to you within <strong>24 hours</strong>.</p>
          <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p><strong>Your message:</strong></p>
          <p style="color: #555;">${escapeMultiline(message)}</p>
          <p>Best regards,<br/><strong>The Masira &amp; CO team</strong></p>
        </div>`,
    }),
    resend.emails.send({
      from: FROM,
      to: process.env.ADMIN_EMAIL!,
      replyTo: email,
      subject: `New enquiry: ${service || "General"} — ${name}`.replace(/[\r\n]/g, " "),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>New contact form submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; font-weight: bold;">Name</td><td style="padding: 8px;">${escapeHtml(name)}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding: 8px; font-weight: bold;">Email</td><td style="padding: 8px;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Phone</td><td style="padding: 8px;">${escapeHtml(phone || "Not provided")}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding: 8px; font-weight: bold;">Service</td><td style="padding: 8px;">${escapeHtml(service || "Not specified")}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; vertical-align: top;">Message</td><td style="padding: 8px;">${escapeMultiline(message)}</td></tr>
          </table>
        </div>`,
    }),
  ]);
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`contact: email ${i} failed`, r.reason);
  });

  return res.status(200).json({ success: true });
}
