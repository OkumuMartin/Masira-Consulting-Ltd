import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { clientIp, rateLimited } from "./_lib";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  if (rateLimited(`status:${clientIp(req)}`, 150, 5 * 60_000)) {
    return res.status(429).json({ error: "Too many requests" });
  }

  const { checkoutRequestId } = req.query;
  if (typeof checkoutRequestId !== "string" || !/^[\w-]{6,100}$/.test(checkoutRequestId)) {
    return res.status(400).json({ error: "checkoutRequestId is required" });
  }

  const { data, error } = await supabase
    .from("payments")
    .select("status, mpesa_receipt, amount, result_desc")
    .eq("checkout_request_id", checkoutRequestId)
    .single();

  if (error || !data) return res.status(404).json({ error: "Payment not found" });

  return res.status(200).json(data);
}
