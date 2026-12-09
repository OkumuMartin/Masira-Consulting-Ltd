import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { clientIp, normalizeKenyanPhone, rateLimited, str } from "./_lib";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

const BASE_URL =
  process.env.MPESA_ENV === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";

async function getAccessToken(): Promise<string> {
  const auth = Buffer.from(`${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`).toString("base64");
  const res = await fetch(`${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  const data = (await res.json().catch(() => ({}))) as { access_token?: string };
  if (!res.ok || !data.access_token) throw new Error(`M-Pesa auth failed (${res.status})`);
  return data.access_token;
}

function getTimestamp() {
  const date = new Date();
  const pad = (n: number) => n.toString().padStart(2, "0");
  return (
    date.getFullYear().toString() +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    pad(date.getSeconds())
  );
}

/** Public base URL for the callback (prefer configured SITE_URL over the Host header). */
function callbackUrl(req: VercelRequest) {
  const base = process.env.SITE_URL?.replace(/\/$/, "") || `https://${req.headers.host}`;
  const secret = process.env.MPESA_CALLBACK_SECRET;
  return `${base}/api/mpesa-callback${secret ? `?token=${encodeURIComponent(secret)}` : ""}`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "Method not allowed" });

  // Stops anyone using the endpoint to spam payment prompts to other people's phones.
  if (rateLimited(`stk:${clientIp(req)}`, 5, 10 * 60_000)) {
    return res.status(429).json({ success: false, error: "Too many payment attempts. Please wait a few minutes." });
  }

  const body = (req.body ?? {}) as Record<string, unknown>;
  const phone = normalizeKenyanPhone(body.phone);
  const amount = Math.round(Number(body.amount));
  const purpose = str(body.purpose, 60) || "Consulting Payment";
  const clientName = str(body.clientName, 100);

  if (!phone) return res.status(400).json({ success: false, error: "Please enter a valid M-Pesa phone number." });
  if (!Number.isFinite(amount) || amount < 1) {
    return res.status(400).json({ success: false, error: "Please enter a valid amount." });
  }

  try {
    const accessToken = await getAccessToken();
    const timestamp = getTimestamp();
    const shortcode = process.env.MPESA_SHORTCODE!;
    const passkey = process.env.MPESA_PASSKEY!;
    const password = Buffer.from(shortcode + passkey + timestamp).toString("base64");

    const stkRes = await fetch(`${BASE_URL}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phone,
        PartyB: shortcode,
        PhoneNumber: phone,
        CallBackURL: callbackUrl(req),
        AccountReference: "Masira Consulting",
        TransactionDesc: purpose,
      }),
    });
    const stkData = (await stkRes.json().catch(() => ({}))) as {
      ResponseCode?: string;
      CheckoutRequestID?: string;
      MerchantRequestID?: string;
      errorMessage?: string;
    };

    if (stkData.ResponseCode !== "0") {
      return res.status(400).json({ success: false, error: stkData.errorMessage || "Failed to initiate payment" });
    }

    const { error: dbError } = await supabase.from("payments").insert([
      {
        checkout_request_id: stkData.CheckoutRequestID,
        merchant_request_id: stkData.MerchantRequestID,
        phone,
        amount,
        purpose,
        client_name: clientName,
        status: "pending",
      },
    ]);
    if (dbError) console.error("stkpush: db insert failed", dbError);

    return res.status(200).json({
      success: true,
      message: "STK Push sent. Check your phone to complete payment.",
      checkoutRequestId: stkData.CheckoutRequestID,
    });
  } catch (error) {
    console.error("stkpush: error", error);
    return res.status(500).json({ success: false, error: "Payment request failed. Please try again." });
  }
}
