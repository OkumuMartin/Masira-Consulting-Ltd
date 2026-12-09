import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { escapeHtml, safeEqual } from "./_lib";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY);

interface CallbackItem {
  Name: string;
  Value?: string | number;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end();

  // Authenticate Safaricom's callback with the secret we embedded in the
  // CallBackURL — otherwise anyone could mark a payment as "completed".
  const secret = process.env.MPESA_CALLBACK_SECRET;
  if (secret) {
    const token = typeof req.query.token === "string" ? req.query.token : "";
    if (!safeEqual(token, secret)) return res.status(401).json({ error: "Unauthorized" });
  } else {
    console.warn("mpesa-callback: MPESA_CALLBACK_SECRET is not set — callback is unauthenticated");
  }

  const callback = req.body?.Body?.stkCallback;
  if (!callback?.CheckoutRequestID) return res.status(400).json({ error: "Invalid callback data" });

  const checkoutRequestId: string = callback.CheckoutRequestID;
  const resultCode = Number(callback.ResultCode);
  const resultDesc: string = callback.ResultDesc ?? "";

  if (resultCode === 0) {
    const items: CallbackItem[] = callback.CallbackMetadata?.Item ?? [];
    const getValue = (name: string) => items.find((i) => i.Name === name)?.Value;
    const mpesaReceipt = getValue("MpesaReceiptNumber");
    const amount = getValue("Amount");
    const phone = getValue("PhoneNumber");

    // Only a pending payment can transition — callbacks can't be replayed to
    // overwrite a finished record.
    const { data: updated } = await supabase
      .from("payments")
      .update({
        status: "completed",
        mpesa_receipt: mpesaReceipt,
        result_desc: resultDesc,
        updated_at: new Date().toISOString(),
      })
      .eq("checkout_request_id", checkoutRequestId)
      .eq("status", "pending")
      .select("id");

    if (updated?.length) {
      try {
        await resend.emails.send({
          from: "Masira & CO Consulting <info@masiraconsultingltd.com>",
          to: process.env.ADMIN_EMAIL!,
          subject: `Payment received — KES ${escapeHtml(amount)}`,
          html: `
            <h2>New M-Pesa payment received</h2>
            <p><strong>Amount:</strong> KES ${escapeHtml(amount)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p><strong>M-Pesa receipt:</strong> ${escapeHtml(mpesaReceipt)}</p>`,
        });
      } catch (err) {
        console.error("mpesa-callback: notification email failed", err);
      }
    }
  } else {
    await supabase
      .from("payments")
      .update({ status: "failed", result_desc: resultDesc, updated_at: new Date().toISOString() })
      .eq("checkout_request_id", checkoutRequestId)
      .eq("status", "pending");
  }

  // Always acknowledge so Safaricom doesn't retry.
  return res.status(200).json({ ResultCode: 0, ResultDesc: "Accepted" });
}
